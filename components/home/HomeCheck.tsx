import { useLocale, useTranslations } from 'next-intl'
import { getPathname } from '@/i18n/navigation'
import { fieldClass, h2Class } from '@/components/ui/kit'

/** A plain form: works before any script has loaded, and lands on the check with the address filled in */
export default function HomeCheck() {
  const t = useTranslations('homeV2.check')
  const locale = useLocale() as 'no' | 'en'
  return (
    <section data-mood data-nav="light" className="overflow-clip bg-bg px-3 pb-section md:px-10">
      <div className="rise mx-auto grid max-w-[95rem] items-end gap-x-16 gap-y-8 rounded-[2rem] bg-client-horbit p-7 text-ink md:p-14 lg:grid-cols-2">
        <div>
          <h2 className={h2Class}>{t('title')}</h2>
          <p className="mt-4 max-w-[40ch] text-xl leading-snug">{t('text')}</p>
        </div>
        <form action={getPathname({ href: '/nettsidesjekk', locale })} method="get" className="flex flex-col gap-3 sm:flex-row">
          <input name="url" type="text" inputMode="url" autoComplete="url" autoCapitalize="none" spellCheck={false} required maxLength={300} aria-label={t('field')} placeholder={t('placeholder')} className={fieldClass} />
          <button type="submit" className="btn-flow shrink-0 bg-ink text-white">{t('button')}</button>
        </form>
      </div>
    </section>
  )
}
