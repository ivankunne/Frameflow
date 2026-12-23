'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { gsap, useGSAP, MOTION_OK } from './motion'
import type { FlowScene } from './flowScene'
import { landing } from './landing'

/*
 * One continuous shot: the coil of frames unrolls, Bara's frame grows until it is
 * the first project, and the next projects follow it past like frames on the same strip. With reduced motion the same
 * markup is a plain stack of sections.
 */

type Shot = { src: string; w: number; h: number; className: string; depth: number; phone?: boolean }
type World = { slug: string; name: string; key: 'bara' | 'pawtraits' | 'betlehem' | 'horbit'; tone: string; nav: 'dark' | 'light'; button: string; shots: Shot[] }

// Every world: the site on a large screen, a second view behind it, a phone in front
const SCREEN = 'left-0 top-[4%] w-[112%] md:left-[2%] md:top-[9%] md:w-[108%]'
const DETAIL = 'left-0 bottom-[2%] w-[60%] md:left-[-4%] md:bottom-[3%] md:w-[48%]'
const PHONE = 'right-[2%] bottom-0 w-[27%] md:right-[1%] md:bottom-[-2%] md:w-[25%]'

const worlds: World[] = [
  {
    slug: 'bara-eiendom', name: 'Bara', key: 'bara', tone: 'bg-client-bara text-ink', nav: 'light', button: 'bg-ink text-white',
    shots: [
      { src: 'bara-hjem', w: 1800, h: 986, className: SCREEN, depth: 0.6 },
      { src: 'bara-park', w: 1200, h: 546, className: DETAIL, depth: 1.1 },
      { src: 'bara-c', w: 640, h: 1385, className: PHONE, depth: 1.6, phone: true },
    ],
  },
  {
    slug: 'pawtraits', name: 'Pawtraits', key: 'pawtraits', tone: 'bg-client-pawtraits text-ink', nav: 'light', button: 'bg-ink text-white',
    shots: [
      { src: 'paw-hjem', w: 1800, h: 1125, className: SCREEN, depth: 0.6 },
      { src: 'paw-butikk', w: 1800, h: 1150, className: DETAIL, depth: 1.1 },
      { src: 'paw-c', w: 640, h: 1385, className: PHONE, depth: 1.6, phone: true },
    ],
  },
  {
    slug: 'betlehem', name: 'Betlehem', key: 'betlehem', tone: 'bg-client-betlehem text-white', nav: 'dark', button: 'bg-white text-ink',
    shots: [
      { src: 'bet-hjem', w: 1800, h: 956, className: SCREEN, depth: 0.6 },
      { src: 'bet-cal', w: 1200, h: 727, className: DETAIL, depth: 1.1 },
      { src: 'bet-c', w: 640, h: 1385, className: PHONE, depth: 1.6, phone: true },
    ],
  },
  {
    slug: 'h-orbit', name: 'h-orbit', key: 'horbit', tone: 'bg-client-horbit text-ink', nav: 'light', button: 'bg-ink text-white',
    shots: [
      { src: 'ho-hjem', w: 1800, h: 938, className: SCREEN, depth: 0.6 },
      { src: 'ho-radio', w: 848, h: 534, className: DETAIL, depth: 1.1 },
      { src: 'ho-login-c', w: 640, h: 1385, className: PHONE, depth: 1.6, phone: true },
    ],
  },
]

// Timeline: when each project starts to arrive, how long that takes, and the hold at the end
const STARTS = [1.25, 2.75, 4.05, 5.35]
const PASS = 0.8
const TOTAL = STARTS[STARTS.length - 1] + PASS + 0.35
// Further forward travels further, so the pictures of one project pass at different speeds
const PACE = [1, 1.22, 1.5]

/** From the picture's own place on the page back to where the 3D stream shows it. */
function handover(panel: HTMLElement, shot: HTMLElement) {
  const { clientWidth: width, clientHeight: height } = panel
  const card = landing(width, height)
  // The panel opens from the same outline
  panel.style.setProperty('--ix', `${(width - card.w) / 2 + 0.5}px`)
  panel.style.setProperty('--iy', `${(height - card.h) / 2 + 0.5}px`)
  panel.style.setProperty('--ir', `${card.radius}px`)
  let left = shot.offsetWidth / 2
  let top = shot.offsetHeight / 2
  for (let el: HTMLElement | null = shot; el && el !== panel; el = el.offsetParent as HTMLElement | null) {
    left += el.offsetLeft
    top += el.offsetTop
  }
  return { x: width / 2 - left, y: height / 2 - top, scale: card.w / shot.offsetWidth }
}

export default function HomeStage() {
  const root = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const scene = useRef<FlowScene | null>(null)
  const t = useTranslations('home.hero')
  const v2 = useTranslations('homeV2')

  // The 3D stream loads after first paint; the headline never waits for it
  useEffect(() => {
    if (!window.matchMedia(MOTION_OK).matches || !canvas.current) return
    let cancelled = false
    const el = canvas.current
    const onVelocity = (e: Event) => scene.current?.push((e as CustomEvent<number>).detail * 0.0035)
    import('./flowScene')
      .then(({ createFlowScene }) => (cancelled ? null : createFlowScene(el, () => { el.style.opacity = '1' })))
      .then((s) => {
        if (!s) return
        if (cancelled) s.destroy()
        else scene.current = s
      })
      .catch(() => { /* No WebGL: the hero stands on its own */ })
    window.addEventListener('flowvelocity', onVelocity)
    return () => {
      cancelled = true
      window.removeEventListener('flowvelocity', onVelocity)
      scene.current?.destroy()
      scene.current = null
    }
  }, [])

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      const q = gsap.utils.selector(root)
      const flow = { p: 0 }
      const panels = q('[data-world]')
      // Bara's frame: 1 = where the 3D stream shows it, 0 = its own place on the page
      const frame = panels[0].querySelector<HTMLElement>('[data-shot]')!
      const grow = { v: 1 }
      let from = { x: 0, y: 0, scale: 1 }
      const place = () => gsap.set(frame, { x: from.x * grow.v, y: from.y * grow.v, scale: 1 + (from.scale - 1) * grow.v })
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: true, onRefresh: () => { from = handover(panels[0], frame); place() } },
        onUpdate: () => {
          place()
          scene.current?.setProgress(flow.p)
          scene.current?.setActive(tl.time() < STARTS[0] + 0.9)
          scene.current?.setHanded(tl.time() > STARTS[0] + 0.04)
        },
      })
      const lines = q('[data-line]')
      tl.to(flow, { p: 1, duration: STARTS[0] - 0.03 }, 0)
        .to([lines[0], lines[2]], { '--x': -100, duration: 0.85, ease: 'power2.in' }, 0)
        .to(lines[1], { '--x': 100, duration: 0.85, ease: 'power2.in' }, 0)
        .to(q('[data-hero-text]'), { autoAlpha: 0, duration: 0.45 }, 0.3)

      panels.forEach((panel, i) => {
        const at = STARTS[i]
        const first = i === 0
        const shots = panel.querySelectorAll<HTMLElement>('[data-shot]')
        const text = at + (first ? 0.35 : 0.42)
        // Opacity, not visibility: links in unopened projects must stay reachable by keyboard
        tl.fromTo(panel, { opacity: 0 }, { opacity: 1, duration: first ? 0.04 : 0.01 }, at)
          .set(panel, { pointerEvents: 'auto' }, at + 0.4)
          .fromTo(panel.querySelectorAll('[data-rise]'), { yPercent: 110 }, { yPercent: 0, duration: 0.4, stagger: 0.06, ease: 'power3.out' }, text)
          .fromTo(panel.querySelector('[data-late]'), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power3.out' }, text + 0.15)

        if (first) {
          tl.fromTo(panel, { '--o': 1 }, { '--o': 0, duration: 0.85, ease: 'power1.out' }, at)
            // The frame itself: starts exactly where the 3D stream left it, then finds its place
            .to(grow, { v: 0, duration: 0.85, ease: 'power1.out' }, at)
          shots.forEach((shot, n) => {
            const depth = Number(shot.dataset.depth)
            if (n === 0) {
              tl.fromTo(shot, { yPercent: 0, rotationY: 0 }, { yPercent: -7 * depth, rotationY: -5 * depth, duration: 1.45, ease: 'power1.out' }, at)
              return
            }
            tl.fromTo(shot, { opacity: 0 }, { opacity: 1, duration: 0.2 }, at + 0.3)
              .fromTo(shot,
                { yPercent: 46 * depth, rotationX: -22 * depth, rotationY: 16 * depth, z: 120 * depth },
                { yPercent: -7 * depth, rotationX: 0, rotationY: -5 * depth, z: 0, duration: 1.05, ease: 'power2.out' }, at + 0.4)
          })
          return
        }

        // The next frame follows the last one past, and its colour comes along at the same speed
        const last = panels[i - 1]
        const pass = { duration: PASS, ease: 'sine.inOut' }
        tl.fromTo(panel, { '--o': 1, '--x': 1 }, { '--o': 0, '--x': 0, ...pass }, at)
          .fromTo(last, { '--x': 0 }, { '--x': -1, immediateRender: false, ...pass }, at)
          .to(last.querySelectorAll('[data-rise]'), { yPercent: -135, duration: 0.28, stagger: 0.03, ease: 'power2.in' }, at)
          .to(last.querySelector('[data-late]'), { opacity: 0, duration: 0.2 }, at)
          .set(last, { opacity: 0 }, at + PASS)
        shots.forEach((shot) => {
          const depth = Number(shot.dataset.depth)
          tl.fromTo(shot, { yPercent: 5 * depth, rotationY: -5 * depth }, { yPercent: -7 * depth, rotationY: -5 * depth, duration: (STARTS[i + 1] ?? TOTAL - PASS) + PASS - at }, at)
        })
      })
      tl.to({}, { duration: 0.01 }, TOTAL - 0.01)
    })
    return () => mm.revert()
  }, { scope: root })

  // Keyboard users: bring a project on stage when its link gets focus
  const showWorld = (i: number) => {
    const el = root.current
    if (!el || !window.matchMedia(MOTION_OK).matches) return
    const at = (STARTS[i] + 1) / TOTAL
    window.scrollTo({ top: el.offsetTop + at * (el.offsetHeight - window.innerHeight), behavior: 'instant' })
  }

  return (
    <div ref={root} className="relative bg-ink motion-safe:h-[450svh]" data-nav="dark">
      <div className="motion-safe:sticky motion-safe:top-0 motion-safe:h-svh motion-safe:overflow-hidden">
        <section className="relative h-svh min-h-[34rem] motion-safe:min-h-0 overflow-hidden text-white">
          <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-700 motion-reduce:hidden" />
          <div aria-hidden="true" data-hero-text className="absolute inset-x-0 bottom-0 h-[78%] bg-gradient-to-t from-ink from-35% via-ink/75 via-70% to-transparent md:hidden" />
          <div className="hero-copy relative mx-auto flex h-full max-w-[100rem] flex-col justify-end px-6 pb-28 max-md:[@media(max-height:42rem)]:pb-7 md:justify-center md:px-10 md:pb-0 pointer-events-none">
            <h1 className="display-text text-fluid-hero !font-semibold !leading-[0.95] !tracking-[-0.045em]">
              {[t('h1Line1'), t('h1Line2'), t('h1Line3')].map((line, i) => (
                <span key={line} data-line className="block [transform:translateX(calc(var(--x,0)*1vw))] overflow-hidden pb-[0.14em] -mb-[0.14em]">
                  <span className="line-in block" style={{ animationDelay: `${i * 90}ms` }}>{line}</span>
                </span>
              ))}
            </h1>
            <div data-hero-text className="mt-7 max-md:[@media(max-height:42rem)]:mt-4 md:mt-10 max-w-[27rem] pointer-events-auto">
              <p className="text-xl max-md:[@media(max-height:42rem)]:text-lg leading-snug text-white/85">{t('description')}</p>
              <div className="mt-7 max-md:[@media(max-height:42rem)]:mt-4 flex flex-wrap items-center gap-x-7 gap-y-3">
                <Link href="/tilbud" className="btn-flow bg-white text-ink">{v2('hero.quote')}</Link>
                <Link href="/kontakt" className="link-flow">{v2('hero.call')}</Link>
              </div>
              <ul className="mt-6 max-md:[@media(max-height:42rem)]:mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[0.95rem] text-white/85">
                {[t('trust1'), t('trust2'), t('trust3')].map((promise) => (
                  <li key={promise} className="flex items-center gap-2">
                    <svg aria-hidden="true" viewBox="0 0 12 12" className="h-3 w-3 shrink-0 fill-none stroke-current stroke-2"><path d="M1.5 6.5 4.5 9.5 10.5 2.5" /></svg>
                    {promise}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <h2 className="sr-only">{v2('work.title')}</h2>
        {worlds.map((world, i) => (
          <section
            key={world.slug}
            data-world
            data-world-nav={world.nav}
            className={`${world.tone} ${i === 0 ? 'frame-open' : 'frame-follow'} relative overflow-hidden motion-safe:absolute motion-safe:inset-0 motion-safe:pointer-events-none motion-safe:opacity-0`}
          >
            <div data-inner className="world-grid mx-auto grid h-full max-w-[100rem] gap-8 px-6 pt-24 pb-24 md:grid-cols-[2fr_3fr] md:items-center md:gap-12 md:px-10 md:py-20 max-md:grid-rows-[auto_1fr]">
              <div>
                <div className="overflow-hidden pb-2"><h3 data-rise className="display-text text-fluid-world !font-semibold !leading-[0.95]">{world.name}</h3></div>
                <div className="overflow-hidden"><p data-rise className="mt-2 md:mt-4 text-lg md:text-xl font-semibold">{v2(`work.${world.key}Kind`)}</p></div>
                <div className="overflow-hidden"><p data-rise className="mt-3 md:mt-6 text-lg md:text-xl leading-snug max-w-[34ch]">{v2(`work.${world.key}Desc`)}</p></div>
                <div data-late>
                <Link
                  href={{ pathname: '/prosjekter/[slug]', params: { slug: world.slug } }}
                  onFocus={(e) => { if (e.currentTarget.matches(':focus-visible')) showWorld(i) }}
                  aria-label={`${v2('work.view')}: ${world.name}`}
                  className={`btn-flow mt-6 md:mt-10 ${world.button}`}
                >
                  {v2('work.view')}
                </Link>
                </div>
              </div>
              <div className="relative min-h-[20rem] md:h-[min(80svh,58vw)] [perspective:1200px]" aria-hidden="true">
                {world.shots.map((shot, n) => (
                  <div key={shot.src} className="frame-pass absolute inset-0" style={{ '--pace': PACE[n] } as React.CSSProperties}>
                  <div data-shot data-depth={shot.depth} className={`absolute overflow-hidden ${shot.phone ? 'rounded-[clamp(1rem,2.4vw,2.25rem)] border-[clamp(0.2rem,0.45vw,0.45rem)] border-ink' : 'rounded-[clamp(0.6rem,1.2vw,1.25rem)] ring-1 ring-white/10'} shadow-[0_2rem_5rem_-1rem_rgb(var(--color-ink)/0.45)] ${shot.className}`}>
                    <Image src={`/frames/${shot.src}.webp`} alt="" width={shot.w} height={shot.h} sizes={shot.phone ? '(min-width: 768px) 16vw, 28vw' : '(min-width: 768px) 62vw, 105vw'} className="block h-auto w-full" />
                  </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
