'use client'

import { usePathname } from '@/i18n/navigation'
import AvailabilityPill from '@/components/AvailabilityPill'
import CursorFollower from '@/components/CursorFollower'

/** Floating extras. The redesigned homepage does without them. */
export default function SiteExtras() {
  if (usePathname() === '/') return null
  return (
    <>
      <AvailabilityPill />
      <CursorFollower />
    </>
  )
}
