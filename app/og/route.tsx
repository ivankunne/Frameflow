import type { NextRequest } from 'next/server'
import { ogCard } from '@/lib/ogCard'

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl
  return ogCard({ title: searchParams.get('title') ?? 'Frameflow Bergen', label: searchParams.get('label') ?? 'Bergen' })
}
