import React from 'react'
import { Link } from '@/i18n/navigation'
import Image from 'next/image'
import { Arrow, Crumbs, PageHero, primaryButton, shell, tones, type Tone } from '@/components/ui/kit'
import type { BlogPost } from '@/lib/data'
import { serviceName } from '@/lib/serviceNames'

function renderInline(text: string): React.ReactNode {
  // Matches **bold** (which may contain links) or [label](href)
  const tokenRegex = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)]+)\)/g
  const parts: React.ReactNode[] = []
  let last = 0
  let m: RegExpExecArray | null
  while ((m = tokenRegex.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index))
    parts.push(
      m[1] !== undefined ? (
        <strong key={m.index} className="font-semibold">{renderInline(m[1])}</strong>
      ) : (
        <Link key={m.index} href={m[3] as any} className="font-semibold text-flow underline underline-offset-4 hover:no-underline">
          {m[2]}
        </Link>
      )
    )
    last = m.index + m[0].length
  }
  if (last < text.length) parts.push(text.slice(last))
  return <>{parts}</>
}

type LineKind = 'h2' | 'h3' | 'ul' | 'ol' | 'table' | 'p'
type Block = { kind: LineKind; lines: string[] }

function lineKind(line: string): LineKind {
  if (line.startsWith('## ')) return 'h2'
  if (line.startsWith('### ')) return 'h3'
  if (line.startsWith('- ')) return 'ul'
  if (/^\d+\. /.test(line)) return 'ol'
  if (line.startsWith('|')) return 'table'
  return 'p'
}

// Groups consecutive lines of the same kind, so a heading or list never swallows its neighbours.
function parseBlocks(content: string): Block[] {
  const blocks: Block[] = []
  for (const chunk of content.split('\n\n')) {
    let current: Block | null = null
    for (const line of chunk.split('\n').map((l) => l.trim()).filter(Boolean)) {
      const kind = lineKind(line)
      if (current && current.kind === kind && kind !== 'h2' && kind !== 'h3') {
        current.lines.push(line)
      } else {
        current = { kind, lines: [line] }
        blocks.push(current)
      }
    }
  }
  return blocks
}

const tableCells = (row: string) => row.replace(/^\||\|$/g, '').split('|').map((c) => c.trim())

const heroTones: Tone[] = ['lavender', 'butter', 'sky', 'mint', 'blush', 'coral']

// Posts are Norwegian only: /en/blogg/* redirects to the indexed /blogg/* page, so keep the plain path
export default function BlogPostClient({ post, relatedPosts }: { post: BlogPost; relatedPosts: BlogPost[] }) {
  const blocks = parseBlocks(post.content)
  // A steady colour per article
  const tone = heroTones[[...post.slug].reduce((n, c) => n + c.charCodeAt(0), 0) % heroTones.length]

  return (
    <>
      <PageHero
        tone={tone}
        title={post.title}
        lead={post.excerpt}
        crumbs={<Crumbs label="Brødsmuler" items={[{ name: 'Hjem', href: '/' }, { name: 'Blogg', href: '/blogg' }, { name: post.title }]} />}
      >
        <p className="mt-8 text-lg font-semibold">{post.category} · {post.readTime} lesing · {post.date}</p>
        <p className="mt-1 text-lg">Ivan Kunne, Daglig leder, Frameflow Bergen</p>
      </PageHero>

      <section data-nav="light" className="bg-bg pb-section text-ink">
        {post.image && (
          <div className="relative">
            <div aria-hidden="true" className={`absolute inset-x-0 top-0 h-1/2 ${tones[tone].field}`} />
            <div className={`${shell} relative`}>
              <div data-morph-to="" className="relative aspect-video overflow-hidden rounded-[2rem]">
                <Image src={post.image.src} alt={post.image.alt} fill sizes="(min-width: 1600px) 95rem, 95vw" className="object-cover" priority />
              </div>
            </div>
          </div>
        )}
        <div className="mx-auto max-w-[46rem] px-6 pt-16 md:pt-24">
          <article className="text-lg leading-[1.75] md:text-xl md:leading-[1.7]">
            {blocks.map(({ kind, lines }, i) => {
              if (kind === 'h2') {
                return (
                  <h2 key={i} className="display-text mb-5 mt-16 text-[clamp(1.9rem,3.2vw,3rem)] !font-semibold first:mt-0">
                    {lines[0].slice(3)}
                  </h2>
                )
              }
              if (kind === 'h3') {
                return (
                  <h3 key={i} className="display-text mb-3 mt-10 text-2xl !font-semibold md:text-[1.7rem]">
                    {lines[0].slice(4)}
                  </h3>
                )
              }
              if (kind === 'ul') {
                return (
                  <ul key={i} className="my-7 flex flex-col gap-3">
                    {lines.map((item, j) => (
                      <li key={j} className="flex items-start gap-4">
                        <span className="mt-[0.7em] h-2 w-2 shrink-0 rounded-full bg-flow" />
                        <span>{renderInline(item.slice(2))}</span>
                      </li>
                    ))}
                  </ul>
                )
              }
              if (kind === 'ol') {
                return (
                  <ol
                    key={i}
                    start={parseInt(lines[0], 10)}
                    className="list-decimal flex flex-col gap-3 my-7 pl-7 marker:text-flow marker:font-semibold"
                  >
                    {lines.map((item, j) => (
                      <li key={j} className="pl-2">{renderInline(item.replace(/^\d+\. /, ''))}</li>
                    ))}
                  </ol>
                )
              }
              if (kind === 'table') {
                const [head, ...body] = lines.filter((l) => !/^\|[\s:|-]+\|$/.test(l)).map(tableCells)
                return (
                  <div key={i} className="edge-fade my-8 overflow-x-auto" tabIndex={0} role="region" aria-label="Tabell">
                    <table className="w-full border-collapse text-left text-lg">
                      <thead>
                        <tr className="border-b-2 border-ink">
                          {head.map((c, j) => (
                            <th key={j} scope="col" className="py-3 pr-6 align-bottom font-semibold">{renderInline(c)}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {body.map((row, r) => (
                          <tr key={r} className="border-b border-border">
                            {row.map((c, j) => (
                              <td key={j} className={`py-3 pr-6 align-top ${j === 0 ? 'font-semibold' : ''}`}>{renderInline(c)}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )
              }
              return (
                <p key={i} className="my-6">
                  {lines.map((line, j) => (
                    <React.Fragment key={j}>
                      {j > 0 && <br />}
                      {renderInline(line)}
                    </React.Fragment>
                  ))}
                </p>
              )
            })}
          </article>

          {post.relatedService && (
            <Link href={post.relatedService.href} className="group mt-16 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-bg-2 p-7 transition-colors hover:bg-ink hover:text-white">
              <span>
                <span className="block text-lg">Relatert tjeneste</span>
                <span className="display-text block text-2xl !font-semibold">{serviceName(post.relatedService.href, 'no')}</span>
              </span>
              <span className="btn-flow bg-ink text-white group-hover:bg-white group-hover:text-ink">Les mer<Arrow /></span>
            </Link>
          )}

          <div data-nav="dark" className="rise mt-6 rounded-[2rem] bg-flow p-7 text-white md:p-10">
            <p className="text-lg font-semibold">Trenger du hjelp?</p>
            <h3 className="display-text mt-2 text-3xl !font-semibold md:text-4xl">La Frameflow ta seg av det.</h3>
            <p className="mt-4 text-lg leading-relaxed">Kontakt meg for en gratis konsultasjon og finn ut hvordan jeg kan hjelpe din bedrift i Bergen.</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
              <Link href="/tilbud" className={primaryButton('flow')}>Be om tilbud<Arrow /></Link>
              <Link href="/kontakt" className="link-flow">Book gratis samtale</Link>
            </div>
          </div>

          <div className="mt-14 flex items-start gap-5 border-t border-ink/15 pt-8">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl">
              <Image src="/avatar.png" alt="Ivan Kunne, daglig leder i Frameflow" fill sizes="56px" className="object-cover" />
            </div>
            <div>
              <p className="text-lg font-semibold">Ivan Kunne, Daglig leder, Frameflow</p>
              <p className="mt-1 text-lg leading-relaxed">Grunnlegger av Frameflow Bergen. Hjelper norske og internasjonale bedrifter med webdesign, branding, foto/video og sosiale medier som gir målbare resultater.</p>
              <a href="/om-oss" className="link-flow">Les mer om Ivan</a>
            </div>
          </div>
        </div>
      </section>

      {relatedPosts.length > 0 && (
        <section data-nav="light" className="overflow-clip bg-bg-2 py-section text-ink">
          <div className={shell}>
            <p className="display-text mb-10 text-fluid-row !font-semibold">Relaterte artikler</p>
            <div className="grid gap-x-6 gap-y-12 md:grid-cols-3">
              {relatedPosts.map((p) => (
                <Link key={p.slug} href={`/blogg/${p.slug}` as any} className="rise group block">
                  {p.image && (
                    <span data-morph="" className="relative block aspect-video overflow-hidden rounded-3xl">
                      <Image src={p.image.src} alt={p.image.alt} fill sizes="(min-width: 768px) 31vw, 92vw" className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.05]" />
                    </span>
                  )}
                  <span className="mt-5 block font-semibold">{p.category}</span>
                  <h4 className="display-text mt-1 text-xl !font-semibold !leading-tight underline-offset-4 group-hover:underline md:text-2xl">{p.title}</h4>
                  <span className="mt-3 flex items-center font-semibold text-flow">Les artikkelen<Arrow /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
