import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { Link } from '@/i18n/navigation'
import ObjectStage from '@/components/ui/ObjectStage'
import { Arrow, PageHero, primaryButton } from '@/components/ui/kit'
import { blogPosts } from '@/lib/data'

// Posts are Norwegian only: /en/blogg/* redirects to the indexed /blogg/* page, so keep the plain path
export default function BloggClient() {
  const t = useTranslations('blog')
  const [featured, ...rest] = blogPosts

  return (
    <>
      <ObjectStage>
        <PageHero tone="butter" label={t('label')} title={t('title')} lead={t('description')} object="bok">
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Link href={`/blogg/${featured.slug}` as any} className={primaryButton('butter')}>{t('newest')}<Arrow /></Link>
            <Link href="/nettsidesjekk" className="link-flow">{t('check')}</Link>
          </div>
        </PageHero>
      </ObjectStage>

      <section data-nav="light" className="overflow-clip bg-bg py-section text-ink">
        <div className="mx-auto max-w-[100rem] px-6 md:px-10">
          <Link href={`/blogg/${featured.slug}` as any} className="group grid items-center gap-x-14 gap-y-7 max-md:-mx-3 max-md:rounded-[2rem] max-md:bg-sky max-md:p-4 max-md:pb-6 lg:grid-cols-[1.4fr_1fr]">
            {featured.image && (
              <span data-morph="" className="relative block aspect-video overflow-hidden rounded-[2rem]">
                <Image src={featured.image.src} alt={featured.image.alt} fill sizes="(min-width: 1024px) 56vw, 92vw" className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]" priority />
              </span>
            )}
            <span className="block max-md:px-2">
              <span className="block text-lg font-semibold">{featured.category}, {featured.readTime} {t('readTime')}</span>
              <h2 className="display-text mt-3 text-[clamp(2rem,3.6vw,3.6rem)] !font-semibold underline-offset-[0.15em] group-hover:underline">{featured.title}</h2>
              <span className="mt-5 block text-xl leading-relaxed">{featured.excerpt}</span>
              <span className="mt-5 block text-lg text-fg-muted max-md:hidden">{featured.date}</span>
              <span className="btn-flow mt-6 bg-ink text-white">{t('read')}<Arrow /></span>
            </span>
          </Link>

          <div className="mt-24 grid gap-x-6 gap-y-16 max-md:mt-10 max-md:gap-y-0 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <Link key={post.slug} href={`/blogg/${post.slug}` as any} className="group max-md:grid max-md:grid-cols-[7rem_1fr] max-md:items-center max-md:gap-x-4 max-md:border-b max-md:border-ink/15 max-md:py-5 rise md:block">
                <span data-morph="" className="relative block aspect-video overflow-hidden rounded-3xl bg-sky max-md:aspect-square max-md:rounded-2xl">
                  {post.image
                    ? <Image src={post.image.src} alt={post.image.alt} fill sizes="(min-width: 1024px) 31vw, (min-width: 768px) 46vw, 92vw" className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.05]" />
                    : <Image src={`/objects/${/foto/i.test(post.category) ? 'foto' : 'bok'}.webp`} alt="" fill sizes="(min-width: 1024px) 31vw, 92vw" className="object-contain p-4" />}
                </span>
                <span className="block min-w-0">
                <span className="block font-semibold md:mt-5">{post.category}, {post.readTime}</span>
                <h3 className="display-text mt-2 text-2xl !font-semibold !leading-tight max-md:mt-1 max-md:text-xl underline-offset-4 group-hover:underline">{post.title}</h3>
                <span className="mt-3 line-clamp-3 block max-md:hidden text-lg leading-relaxed">{post.excerpt}</span>
                <span className="mt-3 block text-fg-muted max-md:hidden">{post.date}</span>
                <span className="mt-2 flex items-center font-semibold text-flow md:mt-4">{t('read')}<Arrow /></span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
