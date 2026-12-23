import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { Link } from '@/i18n/navigation'
import ObjectStage from '@/components/ui/ObjectStage'
import { PageHero } from '@/components/ui/kit'
import { blogPosts } from '@/lib/data'

// Posts are Norwegian only: /en/blogg/* redirects to the indexed /blogg/* page, so keep the plain path
export default function BloggClient() {
  const t = useTranslations('blog')
  const [featured, ...rest] = blogPosts

  return (
    <>
      <ObjectStage>
        <PageHero tone="butter" label={t('label')} title={t('title')} lead={t('description')} object="bok" />
      </ObjectStage>

      <section data-nav="light" className="overflow-clip bg-bg py-section text-ink">
        <div className="mx-auto max-w-[100rem] px-6 md:px-10">
          <Link href={`/blogg/${featured.slug}` as any} className="group grid items-center gap-x-14 gap-y-7 lg:grid-cols-[1.4fr_1fr]">
            {featured.image && (
              <span data-morph="" className="relative block aspect-video overflow-hidden rounded-[2rem]">
                <Image src={featured.image.src} alt={featured.image.alt} fill sizes="(min-width: 1024px) 56vw, 92vw" className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]" priority />
              </span>
            )}
            <span className="block">
              <span className="block text-lg font-semibold">{featured.category}, {featured.readTime} {t('readTime')}</span>
              <h2 className="display-text mt-3 text-[clamp(2rem,3.6vw,3.6rem)] !font-semibold underline-offset-[0.15em] group-hover:underline">{featured.title}</h2>
              <span className="mt-5 block text-xl leading-relaxed">{featured.excerpt}</span>
              <span className="mt-5 block text-lg text-fg-muted">{featured.date}</span>
            </span>
          </Link>

          <div className="mt-24 grid gap-x-6 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <Link key={post.slug} href={`/blogg/${post.slug}` as any} className="rise group block">
                <span data-morph="" className="relative block aspect-video overflow-hidden rounded-3xl bg-sky">
                  {post.image
                    ? <Image src={post.image.src} alt={post.image.alt} fill sizes="(min-width: 1024px) 31vw, (min-width: 768px) 46vw, 92vw" className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.05]" />
                    : <Image src={`/objects/${/foto/i.test(post.category) ? 'foto' : 'bok'}.webp`} alt="" fill sizes="(min-width: 1024px) 31vw, 92vw" className="object-contain p-4" />}
                </span>
                <span className="mt-5 block font-semibold">{post.category}, {post.readTime}</span>
                <h3 className="display-text mt-2 text-2xl !font-semibold !leading-tight underline-offset-4 group-hover:underline">{post.title}</h3>
                <span className="mt-3 line-clamp-3 block text-lg leading-relaxed">{post.excerpt}</span>
                <span className="mt-3 block text-fg-muted">{post.date}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
