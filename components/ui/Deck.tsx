'use client'

import { useLayoutEffect, useRef } from 'react'

/** Stacking cards (.deck-card), on windows that are tall enough for every card. `phones` leaves wide screens alone. */
export default function Deck({ children, phones = false, className = '' }: { children: React.ReactNode; phones?: boolean; className?: string }) {
  const root = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const deck = root.current!
    const fit = () => {
      delete deck.dataset.stack
      const small = innerWidth < 768
      if (small ? !matchMedia('(prefers-reduced-motion: no-preference)').matches : phones || innerWidth < 1024) return
      const cards = [...deck.querySelectorAll<HTMLElement>('.deck-card')]
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
      if (cards.every((c, i) => c.offsetHeight + (4.85 + i * (small ? 0.25 : 0.45)) * rem <= innerHeight)) deck.dataset.stack = ''
    }
    fit()
    document.fonts.ready.then(fit)
    // A phone's address bar changes the height while scrolling: only a new width counts there
    let width = innerWidth
    const onResize = () => {
      if (innerWidth === width && innerWidth < 768) return
      width = innerWidth
      fit()
    }
    addEventListener('resize', onResize)
    return () => removeEventListener('resize', onResize)
  }, [phones])

  // A card reached by keyboard is brought out from under the next one
  const onFocus = (e: React.FocusEvent<HTMLDivElement>) => {
    const deck = e.currentTarget
    const card = (e.target as Element).closest<HTMLElement>('.deck-card')
    if (!card || deck.dataset.stack === undefined || !e.target.matches(':focus-visible')) return
    const cards = [...deck.children] as HTMLElement[]
    const y = cards.slice(0, cards.indexOf(card)).reduce((sum, c) => sum + c.offsetHeight + parseFloat(getComputedStyle(c).marginBottom), 0)
    window.scrollTo({ top: deck.getBoundingClientRect().top + window.scrollY + y - parseFloat(getComputedStyle(card).top) })
  }

  return <div ref={root} onFocus={onFocus} className={`deck ${className}`}>{children}</div>
}
