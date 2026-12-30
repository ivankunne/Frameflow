import Image from 'next/image'
import { useLocale, useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import ObjectStage from '@/components/ui/ObjectStage'
import { Arrow, CtaPanel, h2Class, PageHero, primaryButton, Section, tones, type Tone } from '@/components/ui/kit'
import { PHONE, PHONE_HREF, EMAIL, EMAIL_HREF, GOOGLE_PROFILE } from '@/lib/constants'

export default function OmOssClient() {
  const t = useTranslations('about')
  const isEn = useLocale() === 'en'
  const stats: { value: string; label: string; sub: string; href?: string; tone: Tone }[] = [
    { value: '5+', label: t('stat1'), sub: t('stat1Sub'), tone: 'butter' },
    { value: isEn ? '5.0' : '5,0', label: t('stat2'), sub: t('stat2Sub'), href: GOOGLE_PROFILE, tone: 'coral' },
  ]

  return (
    <>
      <ObjectStage>
      <PageHero tone="mint" label={t('label')} title={t('subtitle')} lead={t('description')} object="bryggen">
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          <Link href="/kontakt" className={primaryButton('mint')}>{t('contact')}<Arrow /></Link>
          <Link href="/vestland" className="link-flow">{t('vestlandLink').replace(' →', '')}</Link>
        </div>
      </PageHero>
      </ObjectStage>

      <Section>
        <div className="grid items-center gap-x-20 gap-y-10 lg:grid-cols-[1fr_1.6fr]">
          <div className="rise relative aspect-[4/5] w-full max-w-[30rem] overflow-hidden rounded-[2rem]" style={{ '--tilt': '-4deg' } as React.CSSProperties}>
            <Image src="/ivan-about.jpg" alt="Ivan Kunne – Daglig leder, Frameflow" fill className="object-cover object-top" sizes="(max-width: 1024px) 92vw, 34vw" />
          </div>
          <div>
            <p className="text-lg font-semibold text-flow">{t('meetTeam')}</p>
            <h2 className={`${h2Class} mt-2`}>{t('founderName')}</h2>
            <div className="mt-6 max-w-[58ch] space-y-5 text-xl leading-relaxed">
              <p>{t('founderBio1')}</p>
              <p>{t('founderBio2')}</p>
              <p>{t('founded')}</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-8">
              <a href={EMAIL_HREF} className="link-flow">{EMAIL}</a>
              <a href={PHONE_HREF} className="link-flow">{PHONE}</a>
            </div>
          </div>
        </div>
        <div className="mt-20 grid gap-4 md:grid-cols-2 md:gap-6">
          {stats.map((s, i) => (
            <div key={s.label} style={{ '--tilt': i % 2 ? '4deg' : '-4deg' } as React.CSSProperties} className={`${tones[s.tone].field} rise rounded-[2rem] p-7 md:p-10`}>
              <p className="display-text text-[clamp(3.5rem,7vw,7rem)] !font-semibold !leading-none">{s.value}</p>
              <p className="mt-8 text-xl font-semibold">{s.label}</p>
              {s.href ? <a href={s.href} target="_blank" rel="noopener" className="link-flow mt-1">{s.sub}</a> : <p className="mt-1 text-lg">{s.sub}</p>}
            </div>
          ))}
        </div>
      </Section>

      <CtaPanel tone="ink" title={t('readyTitle')} text={t('readyDesc')}>
        <Link href="/kontakt" className={primaryButton('ink')}>{t('readyBtn').replace(' →', '')}<Arrow /></Link>
      </CtaPanel>
    </>
  )
}
