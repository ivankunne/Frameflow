import { NextResponse } from 'next/server'
import { checkSite, SiteCheckFailure } from '@/lib/siteCheck'

export const maxDuration = 30

// In-memory, like the contact form: enough for a low-traffic tool, resets on cold start
const attempts = new Map<string, { count: number; resetAt: number }>()
const LIMIT = 12
const WINDOW_MS = 60 * 60 * 1000

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  if (attempts.size > 5000) for (const [key, entry] of attempts) if (now > entry.resetAt) attempts.delete(key)
  const entry = attempts.get(ip)
  if (!entry || now > entry.resetAt) {
    attempts.set(ip, { count: 1, resetAt: now + WINDOW_MS })
    return false
  }
  return ++entry.count > LIMIT
}

const STATUS = { invalid: 400, unreachable: 422, blocked: 422, nothtml: 422 } as const

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
  if (isRateLimited(ip)) return NextResponse.json({ error: 'rate' }, { status: 429 })

  let url: unknown
  try {
    url = (await request.json())?.url
  } catch { /* Handled as an invalid address below */ }
  if (typeof url !== 'string') return NextResponse.json({ error: 'invalid' }, { status: 400 })

  try {
    return NextResponse.json(await checkSite(url))
  } catch (error) {
    const code = error instanceof SiteCheckFailure ? error.code : 'unreachable'
    return NextResponse.json({ error: code }, { status: STATUS[code] })
  }
}
