import { ogCard, ogSize } from '@/lib/ogCard'

export const alt = 'Frameflow – Markedsføringsbyrå i Bergen'
export const size = ogSize
export const contentType = 'image/png'

export default function OgImage() {
  return ogCard({ title: 'Markedsføring i Bergen – som leverer.', label: 'frameflow.no' })
}
