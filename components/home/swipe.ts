import { gsap } from './motion'

/*
 * Touch: one swipe through the project show is one project, however hard the flick.
 * The page follows the finger, then glides to the next stop. Where there is no stop
 * in that direction (above the first, below the last) the browser scrolls as always.
 */

const SLACK = 8
const MIN_SWIPE = 24
/** Finger speed (px/ms) that counts as a flick, or as changing one's mind */
const FLICK = 0.25

type Swipe = { x: number; y: number; from: number; to: number; dir: number; lastY: number; lastT: number; speed: number; on: boolean }

/** `stops`: scroll positions in rising order; the last one is where free scrolling begins. */
export function swipeStops(area: HTMLElement, stops: () => number[]) {
  let swipe: Swipe | null = null
  let glide: gsap.core.Tween | null = null
  let goal = 0
  /** Where the page was when the finger took over */
  let begin = 0

  const scrollTo = (top: number) => window.scrollTo({ top, behavior: 'instant' })
  const glideTo = (top: number) => {
    const pos = { y: window.scrollY }
    goal = top
    glide?.kill()
    glide = gsap.to(pos, {
      y: top,
      duration: gsap.utils.clamp(0.45, 0.8, Math.abs(top - pos.y) / 700),
      ease: 'power2.out',
      onUpdate: () => scrollTo(pos.y),
      onComplete: () => { glide = null },
    })
  }

  const start = (e: TouchEvent) => {
    if (swipe?.on) glideTo(swipe.from)
    swipe = null
    // Two fingers or a zoomed page: that is for the browser
    if (e.touches.length > 1 || (window.visualViewport?.scale ?? 1) > 1.01) return
    const from = glide ? goal : window.scrollY
    const end = stops().at(-1)!
    if (from > end + SLACK || !area.parentElement?.contains(e.target as Node)) return
    const { clientX: x, clientY: y } = e.touches[0]
    swipe = { x, y, from, to: from, dir: 0, lastY: y, lastT: e.timeStamp, speed: 0, on: false }
  }

  const move = (e: TouchEvent) => {
    if (!swipe) return
    const { clientX, clientY } = e.touches[0]
    const pulled = swipe.y - clientY
    if (!swipe.on) {
      if (!pulled && clientX === swipe.x) return
      const { from } = swipe
      const dir = Math.sign(pulled)
      const to = dir > 0 ? stops().find((s) => s > from + SLACK) : stops().filter((s) => s < from - SLACK).at(-1)
      if (!e.cancelable || Math.abs(clientX - swipe.x) > Math.abs(pulled) || to === undefined) {
        swipe = null
        return
      }
      glide?.kill()
      glide = null
      // The page may still be on its way: carry on from where it is now
      Object.assign(swipe, { on: true, to, dir })
      begin = window.scrollY
    }
    e.preventDefault()
    const dt = e.timeStamp - swipe.lastT
    if (dt > 0) {
      swipe.speed = (swipe.lastY - clientY) / dt
      swipe.lastY = clientY
      swipe.lastT = e.timeStamp
    }
    const low = Math.min(begin, swipe.from, swipe.to)
    const high = Math.max(begin, swipe.from, swipe.to)
    scrollTo(gsap.utils.clamp(low, high, begin + pulled))
  }

  const end = (e: TouchEvent) => {
    if (!swipe) return
    const { on, from, to, dir, lastY, lastT, y } = swipe
    const speed = e.timeStamp - lastT > 80 ? 0 : swipe.speed * dir
    swipe = null
    if (!on) return
    const far = (y - lastY) * dir
    glideTo(speed > -FLICK && (far > MIN_SWIPE || speed > FLICK) ? to : from)
  }

  window.addEventListener('touchstart', start, { passive: true })
  window.addEventListener('touchmove', move, { passive: false })
  window.addEventListener('touchend', end, { passive: true })
  window.addEventListener('touchcancel', end, { passive: true })
  return () => {
    glide?.kill()
    window.removeEventListener('touchstart', start)
    window.removeEventListener('touchmove', move)
    window.removeEventListener('touchend', end)
    window.removeEventListener('touchcancel', end)
  }
}
