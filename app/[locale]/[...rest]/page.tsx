import { notFound } from 'next/navigation'

/** Any unknown address ends on the site's own 404 page, with the menu and the footer */
export default function UnknownPage() {
  notFound()
}
