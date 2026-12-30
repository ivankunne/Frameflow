'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { Arrow } from '@/components/ui/kit'
import { gsap, useGSAP, MOTION_OK, TOUCH } from './motion'
import type { FlowScene } from './flowScene'
import GoogleStars from '@/components/ui/GoogleStars'
import { GOOGLE_PROFILE } from '@/lib/constants'
import { landing } from './landing'
import { swipeStops } from './swipe'

/*
 * One continuous shot: the coil of frames unrolls, Bara's frame grows until it is
 * the first project, and the next projects float forward out of the depth in the same way. With reduced motion the same
 * markup is a plain stack of sections.
 */

type Shot = { src: string; w: number; h: number; className: string; depth: number; phone?: boolean }
type World = { slug: string; name: string; key: 'bara' | 'pawtraits' | 'betlehem' | 'horbit'; tone: string; nav: 'dark' | 'light'; button: string; shots: Shot[] }

// Every world: the site on a large screen, a second view behind it, a phone in front
const SCREEN = 'left-0 top-[5%] w-full md:left-[2%] md:top-[9%] md:w-[108%]'
const DETAIL = 'left-0 bottom-0 w-[52%] md:left-[-4%] md:bottom-[3%] md:w-[48%]'
const PHONE = 'right-[3%] bottom-[-2%] w-[27%] md:right-[1%] md:bottom-[-2%] md:w-[25%]'

const worlds: World[] = [
  {
    slug: 'bara-eiendom', name: 'Bara Eiendom', key: 'bara', tone: 'bg-client-bara text-ink', nav: 'light', button: 'bg-ink text-white',
    shots: [
      { src: 'bara-hjem', w: 1800, h: 986, className: SCREEN, depth: 0.6 },
      { src: 'bara-lokaler', w: 1800, h: 1070, className: DETAIL, depth: 1.1 },
      { src: 'bara-reise-c', w: 640, h: 1385, className: PHONE, depth: 1.6, phone: true },
    ],
  },
  {
    slug: 'pawtraits', name: 'Pawtraits', key: 'pawtraits', tone: 'bg-client-pawtraits text-ink', nav: 'light', button: 'bg-ink text-white',
    shots: [
      { src: 'paw-hjem', w: 1800, h: 1125, className: SCREEN, depth: 0.6 },
      { src: 'paw-produkt', w: 1800, h: 1125, className: DETAIL, depth: 1.1 },
      { src: 'paw-c', w: 640, h: 1385, className: PHONE, depth: 1.6, phone: true },
    ],
  },
  {
    slug: 'betlehem', name: 'Betlehem', key: 'betlehem', tone: 'bg-client-betlehem text-white', nav: 'dark', button: 'bg-white text-ink',
    shots: [
      { src: 'bet-hjertet', w: 1800, h: 960, className: SCREEN, depth: 0.6 },
      { src: 'bet-uke', w: 1060, h: 836, className: DETAIL, depth: 1.1 },
      { src: 'bet-c', w: 640, h: 1385, className: PHONE, depth: 1.6, phone: true },
    ],
  },
  {
    slug: 'h-orbit', name: 'h-orbit', key: 'horbit', tone: 'bg-client-horbit text-ink', nav: 'light', button: 'bg-ink text-white',
    shots: [
      { src: 'ho-artister', w: 1800, h: 963, className: SCREEN, depth: 0.6 },
      { src: 'ho-radio', w: 848, h: 534, className: DETAIL, depth: 1.1 },
      { src: 'ho-musikk-d', w: 614, h: 1329, className: PHONE, depth: 1.6, phone: true },
    ],
  },
]

// Timeline: when each project starts to arrive, how long that takes, and the hold at the end
const STARTS = [1.25, 2.8, 4.2, 5.6]
const PASS = 0.8
/** When a project has settled: on touch screens a swipe always stops here */
const REST = [1.25, 1.15, 1.15, 1.1]
const TOTAL = STARTS[STARTS.length - 1] + PASS + 0.35
// Further forward travels further, so the pictures of one project move at different speeds
const PACE = [1, 1.35, 1.8]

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
  const headline = useRef<HTMLHeadingElement>(null)
  const label = useRef<HTMLDivElement>(null)
  const scene = useRef<FlowScene | null>(null)
  const t = useTranslations('home.hero')
  const v2 = useTranslations('homeV2')
  const testimonials = useTranslations('home.testimonials')

  // The 3D stream loads after first paint; the headline never waits for it
  useEffect(() => {
    if (!window.matchMedia(MOTION_OK).matches || !canvas.current) return
    let cancelled = false
    const el = canvas.current
    const onVelocity = (e: Event) => scene.current?.push((e as CustomEvent<number>).detail * 0.0035)
    import('./flowScene')
      .then(({ createFlowScene }) => (cancelled ? null : createFlowScene(el, headline.current, () => { el.style.opacity = '1' })))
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
    mm.add({ ok: MOTION_OK, touch: TOUCH }, (context) => {
      const { ok, touch } = context.conditions!
      if (!ok) return
      const q = gsap.utils.selector(root)
      const flow = { p: 0 }
      const panels = q('[data-world]')
      // Bara's frame: 1 = where the 3D stream shows it, 0 = its own place on the page
      const frame = panels[0].querySelector<HTMLElement>('[data-shot]')!
      const grow = { v: 1 }
      let from = { x: 0, y: 0, scale: 1 }
      const place = () => gsap.set(frame, { x: from.x * grow.v, y: from.y * grow.v, scale: 1 + (from.scale - 1) * grow.v })
      let shown = 0
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: touch ? 0.6 : true, onRefresh: () => { from = handover(panels[0], frame); place() } },
        onUpdate: () => {
          place()
          scene.current?.setProgress(flow.p)
          scene.current?.setActive(tl.time() < STARTS[0] + 0.9)
          scene.current?.setHanded(tl.time() > STARTS[0] + 0.04)
          const now = Math.max(0, STARTS.filter((start) => tl.time() >= start + PASS * 0.45).length - 1)
          if (now !== shown) {
            shown = now
            label.current!.style.setProperty('--n', String(now))
            label.current!.dataset.tone = worlds[now].nav
          }
        },
      })
      const lines = q('[data-line]')
      tl.to(flow, { p: 1, duration: STARTS[0] - 0.03 }, 0)
      if (touch) {
        // Little room to the sides: the text lifts away in one piece
        tl.to(q('[data-hero-copy]'), { yPercent: -14, autoAlpha: 0, duration: 0.6, ease: 'sine.in' }, 0)
          .to(q('[data-scrim]'), { autoAlpha: 0, duration: 0.6 }, 0.1)
      } else {
        tl.to([lines[0], lines[2]], { '--x': -100, duration: 0.85, ease: 'power2.in' }, 0)
          .to(lines[1], { '--x': 100, duration: 0.85, ease: 'power2.in' }, 0)
          .to(q('[data-hero-text], [data-scrim]'), { autoAlpha: 0, duration: 0.45 }, 0.3)
      }

      tl.fromTo(label.current, { opacity: 0 }, { opacity: 1, duration: 0.42, ease: 'sine.out' }, STARTS[0] + 0.3)

      panels.forEach((panel, i) => {
        const at = STARTS[i]
        const first = i === 0
        const shots = panel.querySelectorAll<HTMLElement>('[data-shot]')
        const text = at + (first ? 0.35 : 0.44)
        // Opacity, not visibility: links in unopened projects must stay reachable by keyboard
        tl.fromTo(panel, { opacity: 0 }, { opacity: 1, duration: first ? 0.04 : PASS * 0.75, ease: first ? 'none' : 'sine.inOut' }, at)
          .set(panel, { pointerEvents: 'auto' }, at + 0.4)
          .fromTo(panel.querySelectorAll('[data-rise]'), { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 0.42, stagger: 0.06, ease: 'sine.out' }, text)
          .fromTo(panel.querySelector('[data-late]'), { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 0.42, ease: 'sine.out' }, text + 0.18)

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

        // One project floats up and away while the next comes forward out of the depth.
        // The colours melt into each other; there is never an edge.
        const last = panels[i - 1]
        const pass = { duration: PASS, ease: 'sine.inOut' }
        tl.to(last.querySelectorAll('[data-rise]'), { opacity: 0, y: -28, duration: 0.32, stagger: 0.03, ease: 'sine.in' }, at)
          .to(last.querySelector('[data-late]'), { opacity: 0, y: -28, duration: 0.32, ease: 'sine.in' }, at)
          .fromTo(last, { '--away': 0 }, { '--away': 1, immediateRender: false, ...pass }, at)
          .to(last.querySelectorAll('[data-shot]'), { opacity: 0, duration: 0.42, stagger: 0.04, ease: 'sine.inOut' }, at + 0.02)
          .set(last, { opacity: 0 }, at + PASS)
          .fromTo(panel, { '--far': 1 }, { '--far': 0, duration: PASS + 0.2, ease: 'sine.out' }, at)
        shots.forEach((shot, n) => {
          const depth = Number(shot.dataset.depth)
          tl.fromTo(shot, { yPercent: 5 * depth, rotationY: -5 * depth }, { yPercent: -7 * depth, rotationY: -5 * depth, duration: (STARTS[i + 1] ?? TOTAL - PASS) + PASS - at }, at)
            .fromTo(shot, { opacity: 0 }, { opacity: 1, duration: 0.42, ease: 'sine.inOut' }, at + 0.34 + n * 0.06)
        })
      })
      tl.to({}, { duration: 0.01 }, TOTAL - 0.01)

      if (!touch) return
      return swipeStops(root.current!, () => [
        0,
        ...STARTS.map((at, i) => Math.round(((at + REST[i]) / TOTAL) * tl.scrollTrigger!.end)),
        root.current!.offsetHeight,
      ])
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
    <div ref={root} className="relative bg-ink motion-safe:[height:var(--show-height)]" data-nav="dark">
      {/* lvh: when a phone hides its address bar, the picture still reaches the bottom. The content stays within svh. */}
      <div className="motion-safe:sticky motion-safe:top-0 motion-safe:h-lvh motion-safe:overflow-hidden">
        <section className="relative h-svh motion-safe:h-lvh min-h-[34rem] motion-safe:min-h-0 overflow-hidden text-white">
          <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-700 motion-reduce:hidden" />
          <div aria-hidden="true" data-scrim className="absolute inset-x-0 bottom-0 top-[34svh] bg-gradient-to-t from-ink from-45% via-ink/75 via-80% to-transparent md:hidden" />
          <div data-hero-copy className="hero-copy relative mx-auto flex h-svh max-w-[100rem] flex-col justify-end px-6 pb-9 md:pt-20 max-md:[@media(max-height:42rem)]:pb-7 md:justify-center md:px-10 md:pb-0 pointer-events-none">
            <h1 ref={headline} className="display-text text-fluid-hero !font-semibold !leading-[0.95] !tracking-[-0.045em]">
              {[t('h1Line1'), t('h1Line2'), t('h1Line3')].map((line, i) => (
                <span key={line} data-line className="block [transform:translateX(calc(var(--x,0)*1vw))] overflow-hidden pb-[0.14em] -mb-[0.14em]">
                  <span className="line-in block" style={{ animationDelay: `${i * 90}ms` }}>{line}</span>
                </span>
              ))}
            </h1>
            <div data-hero-text className="mt-7 max-md:[@media(max-height:42rem)]:mt-4 md:mt-10 md:[@media(max-height:52rem)]:mt-5 max-w-[27rem] pointer-events-auto">
              <p className="text-xl max-md:[@media(max-height:42rem)]:text-lg leading-snug text-white/85">{t('description')}</p>
              <div className="mt-7 max-md:[@media(max-height:42rem)]:mt-4 flex flex-wrap items-center gap-x-7 gap-y-3">
                <Link href="/tilbud" className="btn-flow bg-white text-ink">{v2('hero.quote')}<Arrow /></Link>
                <Link href="/kontakt" className="link-flow">{v2('hero.call')}</Link>
              </div>
              <a href={GOOGLE_PROFILE} target="_blank" rel="noopener" className="hero-review group mt-7 block w-fit max-md:mt-5 md:[@media(max-height:52rem)]:mt-5 max-md:[@media(max-height:42rem)]:mt-3">
                <GoogleStars small label={testimonials('t3Stars')} />
                <span className="mt-1.5 block text-[0.95rem] leading-snug md:text-base underline-offset-4 group-hover:underline">{v2('hero.review')}</span>
                <span className="block text-[0.95rem] leading-snug text-white/85">{v2('hero.reviewBy')}</span>
              </a>
              <ul className="mt-6 max-md:hidden md:[@media(max-height:52rem)]:mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-[0.95rem] text-white/85">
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
        {/* Stays put while the projects change behind it */}
        <div ref={label} aria-hidden="true" className="world-label pointer-events-none z-10 mx-auto max-w-[100rem] px-6 text-base font-semibold motion-safe:absolute motion-safe:inset-x-0 motion-safe:top-[5.4rem] motion-safe:opacity-0 motion-reduce:py-8 motion-reduce:text-white md:px-10 md:text-lg md:motion-safe:top-[6.75rem]">
          {v2('work.label')}
          <span className="ml-3 inline-flex tabular-nums motion-reduce:hidden">
            <span className="h-[1.5em] overflow-hidden"><span className="world-count block">{worlds.map((world, i) => <span key={world.slug} className="block h-[1.5em] leading-[1.5]">{i + 1}</span>)}</span></span>
            <span className="leading-[1.5]">/{worlds.length}</span>
          </span>
        </div>
        {worlds.map((world, i) => (
          <section
            key={world.slug}
            data-world
            data-world-nav={world.nav}
            className={`${world.tone} ${i === 0 ? 'frame-open' : ''} relative overflow-hidden motion-safe:absolute motion-safe:inset-0 motion-safe:pointer-events-none motion-safe:opacity-0`}
          >
            <div data-inner className="world-grid mx-auto grid motion-safe:h-svh max-w-[100rem] gap-6 px-6 pt-[7.6rem] pb-10 max-md:[@media(max-height:42rem)]:gap-3 max-md:[@media(max-height:42rem)]:pt-[7.1rem] max-md:[@media(max-height:42rem)]:pb-5 md:gap-8 md:grid-cols-[2fr_3fr] md:items-center md:gap-12 md:px-10 md:pt-36 md:pb-14 max-md:grid-rows-[auto_1fr]">
              <div>
                <div className="pb-2"><h3 data-rise className="display-text text-fluid-world !font-semibold !leading-[0.95]">{world.name}</h3></div>
                <div><p data-rise className="mt-2 md:mt-4 text-lg md:text-xl font-semibold">{v2(`work.${world.key}Kind`)}</p></div>
                <div><p data-rise className="mt-3 max-md:[@media(max-height:42rem)]:mt-2 md:mt-6 text-lg max-md:[@media(max-height:42rem)]:text-[1.05rem] md:text-xl leading-snug max-w-[34ch]">{v2(`work.${world.key}Desc`)}</p></div>
                <div data-late>
                <Link
                  href={{ pathname: '/prosjekter/[slug]', params: { slug: world.slug } }}
                  onFocus={(e) => { if (e.currentTarget.matches(':focus-visible')) showWorld(i) }}
                  aria-label={`${v2('work.view')}: ${world.name}`}
                  className={`btn-flow mt-6 max-md:[@media(max-height:42rem)]:mt-4 md:mt-10 ${world.button}`}
                >
                  {v2('work.view')}<Arrow />
                </Link>
                </div>
              </div>
              <div className="shot-space min-h-0" aria-hidden="true">
              <div className="shot-stage relative md:h-[min(80svh,58vw)] [perspective:1200px]">
                {world.shots.map((shot, n) => (
                  <div key={shot.src} className="frame-float absolute inset-0" style={{ '--pace': PACE[n] } as React.CSSProperties}>
                  <div data-shot data-depth={shot.depth} className={`absolute overflow-hidden ${shot.phone ? 'rounded-[clamp(1rem,2.4vw,2.25rem)] border-[clamp(0.2rem,0.45vw,0.45rem)] border-ink' : 'rounded-[clamp(0.6rem,1.2vw,1.25rem)] ring-1 ring-white/10'} shadow-[0_2rem_5rem_-1rem_rgb(var(--color-ink)/0.45)] ${shot.className}`}>
                    <Image src={`/frames/${shot.src}.webp`} alt="" width={shot.w} height={shot.h} sizes={shot.phone ? '(min-width: 768px) 16vw, 28vw' : '(min-width: 768px) 62vw, 105vw'} className="block h-auto w-full" />
                  </div>
                  </div>
                ))}
              </div>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
