'use client'

import { usePathname } from '@/i18n/navigation'
import AvailabilityPill from '@/components/AvailabilityPill'
import CursorFollower from '@/components/CursorFollower'
import RouteTransition from '@/components/RouteTransition'

/** Page transitions everywhere; the floating extras only off the redesigned homepage. */
export default function SiteExtras() {
  const isHome = usePathname() === '/'
  return (
    <>
      <RouteTransition />
      {!isHome && <AvailabilityPill />}
      {!isHome && <CursorFollower />}
    </>
  )
}
