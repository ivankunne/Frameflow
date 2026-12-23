import http from 'node:http'
import https from 'node:https'
import { lookup as dnsLookup, type LookupAddress } from 'node:dns'
import { BlockList, isIP, type LookupFunction } from 'node:net'
import { promisify } from 'node:util'
import { brotliDecompress, gunzip, inflate } from 'node:zlib'
import { Parser } from 'htmlparser2'

/**
 * The free website check. It fetches an address typed in by a stranger, so every
 * request, redirect and image goes through safeFetch: public hosts only, checked
 * at the moment of connecting, with hard limits on time and size.
 */

export type CheckStatus = 'ok' | 'warn' | 'fail'
export type CheckGroup = 'speed' | 'mobile' | 'google'
export type CheckId =
  | 'response' | 'images' | 'compression' | 'blocking'
  | 'viewport' | 'phone' | 'alt' | 'lang'
  | 'https' | 'indexable' | 'title' | 'description' | 'h1' | 'text' | 'schema' | 'sitemap' | 'share'
export type Check = { id: CheckId; group: CheckGroup; status: CheckStatus; value: number }
export type SiteReport = { url: string; host: string; checks: Check[] }
export type SiteCheckError = 'invalid' | 'unreachable' | 'blocked' | 'nothtml'

export class SiteCheckFailure extends Error {
  code: SiteCheckError
  constructor(code: SiteCheckError) {
    super(code)
    this.code = code
  }
}

const USER_AGENT = 'Mozilla/5.0 (compatible; FrameflowSiteCheck/1.0; +https://www.frameflow.no/nettsidesjekk)'
const MAX_HTML = 3 * 1024 * 1024
const MAX_REDIRECTS = 5
const CHUNK = 16 * 1024

// ── Public addresses only ─────────────────────────────────────────────────────
const blockedV4 = new BlockList()
for (const [net, bits] of [
  ['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16], ['172.16.0.0', 12],
  ['192.0.0.0', 24], ['192.0.2.0', 24], ['192.88.99.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15],
  ['198.51.100.0', 24], ['203.0.113.0', 24], ['224.0.0.0', 4], ['240.0.0.0', 4],
] as const) blockedV4.addSubnet(net, bits, 'ipv4')

const globalV6 = new BlockList()
globalV6.addSubnet('2000::', 3, 'ipv6')
const blockedV6 = new BlockList()
for (const [net, bits] of [['2001::', 23], ['2001:db8::', 32], ['2002::', 16], ['3fff::', 20]] as const) blockedV6.addSubnet(net, bits, 'ipv6')

export function isPublicAddress(address: string): boolean {
  const family = isIP(address)
  if (family === 4) return !blockedV4.check(address, 'ipv4')
  if (family === 6) return globalV6.check(address, 'ipv6') && !blockedV6.check(address, 'ipv6')
  return false
}

/** Runs when the socket connects, so a name cannot change its answer after being checked */
const publicLookup: LookupFunction = (hostname, options, callback) => {
  dnsLookup(hostname, { ...options, all: true }, (error, addresses) => {
    if (error) return callback(error, '', 0)
    const list = addresses as LookupAddress[]
    if (list.length === 0 || !list.every((a) => isPublicAddress(a.address))) {
      return callback(Object.assign(new Error('Address not allowed'), { code: 'ENOTFOUND' }), '', 0)
    }
    if (options.all) return callback(null, list)
    callback(null, list[0].address, list[0].family)
  })
}

function assertAllowed(url: URL) {
  const host = url.hostname.replace(/\.$/, '')
  const allowed =
    (url.protocol === 'https:' || url.protocol === 'http:') &&
    !url.port && !url.username && !url.password &&
    // A literal IP never reaches the lookup above, so it is refused here
    !host.startsWith('[') && isIP(host) === 0 &&
    host.includes('.') && !/\.(local|localhost|internal|intranet|lan|home|test|invalid|onion)$/i.test(host)
  if (!allowed) throw new SiteCheckFailure('invalid')
}

export function normaliseUrl(input: string): URL {
  const raw = input.trim()
  if (!raw || raw.length > 300 || /\s/.test(raw)) throw new SiteCheckFailure('invalid')
  let url: URL
  try {
    url = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(raw) ? raw : `https://${raw}`)
  } catch {
    throw new SiteCheckFailure('invalid')
  }
  url.hash = ''
  assertAllowed(url)
  return url
}

// ── Fetching ──────────────────────────────────────────────────────────────────
type Fetched = { url: URL; status: number; headers: http.IncomingHttpHeaders; body: Buffer; ms: number }

function requestOnce(url: URL, method: 'GET' | 'HEAD', signal: AbortSignal, maxBytes: number, accept: string): Promise<Fetched> {
  assertAllowed(url)
  return new Promise((resolve, reject) => {
    const started = performance.now()
    const request = (url.protocol === 'https:' ? https : http).request(url, {
      method, signal, agent: false, lookup: publicLookup, maxHeaderSize: 32 * 1024,
      headers: { 'User-Agent': USER_AGENT, Accept: accept, 'Accept-Encoding': 'br, gzip', 'Accept-Language': 'nb-NO,nb;q=0.9,en;q=0.6' },
    }, (response) => {
      const ms = performance.now() - started
      const status = response.statusCode ?? 0
      const done = (body: Buffer) => resolve({ url, status, headers: response.headers, body, ms })
      if (method === 'HEAD' || (status >= 300 && status < 400)) {
        response.destroy()
        return done(Buffer.alloc(0))
      }
      const chunks: Buffer[] = []
      let size = 0
      response.on('data', (chunk: Buffer) => {
        size += chunk.length
        if (size > maxBytes) { response.destroy(); reject(new Error('Too large')); return }
        chunks.push(chunk)
      })
      response.on('end', () => done(Buffer.concat(chunks)))
      response.on('error', reject)
    })
    request.on('error', reject)
    request.end()
  })
}

async function safeFetch(start: URL, method: 'GET' | 'HEAD', signal: AbortSignal, maxBytes: number, accept = '*/*'): Promise<Fetched> {
  let url = start
  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    const result = await requestOnce(url, method, signal, maxBytes, accept)
    const { location } = result.headers
    if (result.status < 300 || result.status >= 400 || !location) return result
    url = new URL(location, url)
  }
  throw new Error('Too many redirects')
}

const unpackers = { br: promisify(brotliDecompress), gzip: promisify(gunzip), deflate: promisify(inflate) }

async function readText({ body, headers }: Fetched): Promise<string> {
  const encoding = headers['content-encoding']?.trim().toLowerCase() as keyof typeof unpackers | undefined
  const unpack = encoding && unpackers[encoding]
  const bytes = unpack ? await unpack(body, { maxOutputLength: MAX_HTML * 2 }) : body
  const charset = /charset=["']?([\w-]+)/i.exec(headers['content-type'] ?? '')?.[1]
    ?? /<meta[^>]{0,200}charset=["']?([\w-]+)/i.exec(bytes.subarray(0, 2048).toString('latin1'))?.[1]
  try {
    return new TextDecoder(charset ?? 'utf-8').decode(bytes)
  } catch {
    return bytes.toString('utf8')
  }
}

// ── Reading the page ──────────────────────────────────────────────────────────
type Page = {
  title: string; description: string; lang: string; viewport: string; robots: string
  h1: number; words: number; images: string[]; imageCount: number; missingAlt: number
  phone: boolean; schema: boolean; share: boolean; blocking: number
}

const HIDDEN = new Set(['script', 'style', 'noscript', 'template', 'svg'])

/** The file a browser would pick on an ordinary screen, not the largest on offer */
function imageSource(attributes: Record<string, string>): string | undefined {
  const sources = (attributes.srcset ?? attributes['data-srcset'] ?? '')
    .split(/,\s+/)
    .map((part) => part.trim().split(/\s+/))
    .filter(([src, width]) => src && /^\d+w$/.test(width ?? ''))
    .map(([src, width]) => ({ src, width: parseInt(width, 10) }))
    .sort((a, b) => a.width - b.width)
  return (sources.find((s) => s.width >= 1000) ?? sources.at(-1))?.src ?? attributes['data-src'] ?? attributes.src
}

export function readPage(html: string): Page {
  const page: Page = {
    title: '', description: '', lang: '', viewport: '', robots: '', h1: 0, words: 0, images: [], imageCount: 0, missingAlt: 0,
    phone: false, schema: false, share: false, blocking: 0,
  }
  let hidden = 0
  let svg = 0
  let inHead = false
  let inTitle = false
  const parser = new Parser({
    onopentag(name, a) {
      if (name === 'svg') svg++
      if (name === 'html') page.lang = (a.lang ?? '').trim()
      if (name === 'head') inHead = true
      if (name === 'body') inHead = false
      if (name === 'title' && !svg && !page.title) inTitle = true
      if (name === 'h1') page.h1++
      if (name === 'meta') {
        const key = (a.name ?? a.property ?? '').toLowerCase()
        const content = (a.content ?? '').trim()
        if (key === 'description') page.description ||= content
        if (key === 'viewport') page.viewport ||= content.toLowerCase()
        if (key === 'robots' || key === 'googlebot') page.robots += ` ${content.toLowerCase()}`
        if (key === 'og:image' && content) page.share = true
      }
      if (name === 'script') {
        const type = (a.type ?? '').toLowerCase()
        if (type === 'application/ld+json') page.schema = true
        if (inHead && a.src && type !== 'module' && !('async' in a) && !('defer' in a)) page.blocking++
      }
      if ('itemtype' in a) page.schema = true
      if (name === 'a' && /^tel:/i.test((a.href ?? '').trim())) page.phone = true
      if (name === 'img') {
        page.imageCount++
        if (!('alt' in a)) page.missingAlt++
        const src = imageSource(a)
        if (src && !src.startsWith('data:') && page.images.length < 10 && !page.images.includes(src)) page.images.push(src)
      }
      if (HIDDEN.has(name)) hidden++
    },
    ontext(text) {
      if (inTitle) page.title += text
      else if (!hidden && !inHead) page.words += text.match(/[\p{L}\p{N}]+/gu)?.length ?? 0
    },
    onclosetag(name) {
      if (name === 'svg') svg--
      if (name === 'title') inTitle = false
      if (name === 'head') inHead = false
      if (HIDDEN.has(name)) hidden--
    },
  }, { decodeEntities: true })
  // In pieces, so a page built to be slow to read is cut off instead of holding the server
  const deadline = performance.now() + 1500
  for (let i = 0; i < html.length && performance.now() < deadline; i += CHUNK) parser.write(html.slice(i, i + CHUNK))
  parser.end()
  page.title = page.title.replace(/\s+/g, ' ').trim()
  return page
}

async function largestImage(page: Page, base: URL): Promise<number | null> {
  const signal = AbortSignal.timeout(4000)
  const sizes = await Promise.all(page.images.map(async (src) => {
    try {
      const result = await safeFetch(new URL(src, base), 'HEAD', signal, 0, 'image/avif,image/webp,image/*,*/*;q=0.8')
      return result.status === 200 ? Number(result.headers['content-length']) || 0 : 0
    } catch {
      return 0
    }
  }))
  const largest = Math.max(0, ...sizes)
  return largest > 0 ? Math.round(largest / 1024) : null
}

async function hasSitemap(origin: string): Promise<boolean> {
  const signal = AbortSignal.timeout(4000)
  const [robots, sitemap] = await Promise.all([
    safeFetch(new URL('/robots.txt', origin), 'GET', signal, 512 * 1024).then(async (r) => r.status === 200 && /^\s*sitemap:/im.test(await readText(r))).catch(() => false),
    safeFetch(new URL('/sitemap.xml', origin), 'HEAD', signal, 0).then((r) => r.status === 200 && /xml/i.test(r.headers['content-type'] ?? '')).catch(() => false),
  ])
  return robots || sitemap
}

const grade = (ok: boolean, warn = false): CheckStatus => (ok ? 'ok' : warn ? 'warn' : 'fail')

export async function checkSite(input: string): Promise<SiteReport> {
  const start = normaliseUrl(input)
  const signal = AbortSignal.timeout(12_000)
  let response: Fetched
  try {
    try {
      response = await safeFetch(start, 'GET', signal, MAX_HTML, 'text/html,application/xhtml+xml')
    } catch (error) {
      // Typed without a protocol and no secure version: try the plain one, and say so in the report
      if (error instanceof SiteCheckFailure || /^https?:\/\//i.test(input.trim()) || signal.aborted) throw error
      const plain = new URL(start)
      plain.protocol = 'http:'
      response = await safeFetch(plain, 'GET', signal, MAX_HTML, 'text/html,application/xhtml+xml')
    }
  } catch (error) {
    throw error instanceof SiteCheckFailure ? error : new SiteCheckFailure('unreachable')
  }
  if ([401, 403, 429, 503].includes(response.status)) throw new SiteCheckFailure('blocked')
  if (response.status !== 200) throw new SiteCheckFailure('unreachable')
  if (!/html/i.test(response.headers['content-type'] ?? '')) throw new SiteCheckFailure('nothtml')

  let html: string
  try {
    html = await readText(response)
  } catch {
    throw new SiteCheckFailure('unreachable')
  }
  const page = readPage(html)
  const [image, sitemap] = await Promise.all([largestImage(page, response.url), hasSitemap(response.url.origin)])

  const ms = Math.round(response.ms)
  const zoomBlocked = /user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0*)?(?![\d.])/.test(page.viewport)
  const noindex = /noindex|none/.test(`${page.robots} ${String(response.headers['x-robots-tag'] ?? '').toLowerCase()}`)
  const checks: Check[] = [
    { id: 'response', group: 'speed', status: grade(ms <= 800, ms <= 1800), value: ms },
    ...(image === null ? [] : [{ id: 'images', group: 'speed', status: grade(image <= 300, image <= 800), value: image } as const]),
    { id: 'compression', group: 'speed', status: grade(!!response.headers['content-encoding'], true), value: Math.round(html.length / 1024) },
    { id: 'blocking', group: 'speed', status: grade(page.blocking <= 2, page.blocking <= 8), value: page.blocking },
    { id: 'viewport', group: 'mobile', status: !page.viewport.includes('width') ? 'fail' : zoomBlocked ? 'warn' : 'ok', value: zoomBlocked ? 1 : 0 },
    { id: 'phone', group: 'mobile', status: grade(page.phone, true), value: 0 },
    { id: 'alt', group: 'mobile', status: grade(page.missingAlt === 0, page.missingAlt <= page.imageCount / 2), value: page.missingAlt },
    { id: 'lang', group: 'mobile', status: grade(!!page.lang, true), value: 0 },
    { id: 'https', group: 'google', status: grade(response.url.protocol === 'https:'), value: 0 },
    { id: 'indexable', group: 'google', status: grade(!noindex), value: 0 },
    { id: 'title', group: 'google', status: !page.title ? 'fail' : grade(page.title.length >= 15 && page.title.length <= 65, true), value: page.title.length },
    { id: 'description', group: 'google', status: !page.description ? 'fail' : grade(page.description.length >= 70 && page.description.length <= 165, true), value: page.description.length },
    { id: 'h1', group: 'google', status: grade(page.h1 === 1, page.h1 > 1), value: page.h1 },
    { id: 'text', group: 'google', status: grade(page.words >= 200, page.words >= 60), value: page.words },
    { id: 'schema', group: 'google', status: grade(page.schema, true), value: 0 },
    { id: 'sitemap', group: 'google', status: grade(sitemap, true), value: 0 },
    { id: 'share', group: 'google', status: grade(page.share, true), value: 0 },
  ]
  return { url: response.url.origin + response.url.pathname, host: response.url.hostname.replace(/^www\./, ''), checks }
}
