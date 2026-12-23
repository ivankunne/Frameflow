'use client'

import { useLayoutEffect, useRef } from 'react'

/** Stacking cards (.deck-card), on wide windows that are tall enough for every card. */
export default function Deck({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const deck = root.current!
    const fit = () => {
      delete deck.dataset.stack
      if (innerWidth < 1024) return
      const cards = [...deck.querySelectorAll<HTMLElement>('.deck-card')]
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
      if (cards.every((c, i) => c.offsetHeight + (4.85 + i * 0.45) * rem <= innerHeight)) deck.dataset.stack = ''
    }
    fit()
    document.fonts.ready.then(fit)
    addEventListener('resize', fit)
    return () => removeEventListener('resize', fit)
  }, [])

  // A card reached by keyboard is brought out from under the next one
  const onFocus = (e: React.FocusEvent<HTMLDivElement>) => {
    const deck = e.currentTarget
    const card = (e.target as Element).closest<HTMLElement>('.deck-card')
    if (!card || deck.dataset.stack === undefined || !e.target.matches(':focus-visible')) return
    const cards = [...deck.children] as HTMLElement[]
    const y = cards.slice(0, cards.indexOf(card)).reduce((sum, c) => sum + c.offsetHeight + parseFloat(getComputedStyle(c).marginBottom), 0)
    window.scrollTo({ top: deck.getBoundingClientRect().top + window.scrollY + y - parseFloat(getComputedStyle(card).top) })
  }

  return <div ref={root} onFocus={onFocus} className="deck">{children}</div>
}
