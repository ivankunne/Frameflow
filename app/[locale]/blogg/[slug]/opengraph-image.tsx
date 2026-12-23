import { getBlogPost } from '@/lib/data'
import { ogCard, ogSize } from '@/lib/ogCard'

export const alt = 'Frameflow Blogg'
export const size = ogSize
export const contentType = 'image/png'

export default async function OgImage({ params }: { params: Promise<{ slug: string }> }) {
  const post = getBlogPost((await params).slug)
  return ogCard({ title: post?.title ?? 'Frameflow Blogg', label: post?.category ?? 'Blogg', fallback: 'blogg' })
}
