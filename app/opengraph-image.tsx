import { ogCard, ogSize } from '@/lib/ogCard'

export const alt = 'Frameflow – Webbyrå i Bergen'
export const size = ogSize
export const contentType = 'image/png'

export default function OgImage() {
  return ogCard({ title: 'Nettsider i Bergen som blir funnet.', label: 'frameflow.no' })
}
