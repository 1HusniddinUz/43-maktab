import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FaRegCalendar, FaArrowLeftLong } from 'react-icons/fa6'
import { Seo } from '@/components/common/Seo'
import { PageHeader } from '@/components/common/PageHeader'
import { NewsCard } from '@/components/common/NewsCard'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { news, newsCategories } from '@/data/news'
import { useLocalized } from '@/lib/useLocalized'
import { useFormatDate } from '@/lib/useFormatDate'

export default function NewsDetail() {
  const { slug } = useParams()
  const { t } = useTranslation()
  const tl = useLocalized()
  const fmt = useFormatDate()

  const item = news.find((n) => n.slug === slug)

  if (!item) {
    return (
      <>
        <Seo title={t('pages.notFound.title')} />
        <PageHeader title={t('pages.news.title')} crumbs={[{ label: t('pages.news.title') }]} />
        <section className="container-site py-20 text-center">
          <p className="mb-6 text-muted-foreground">{t('common.noResults')}</p>
          <Button asChild variant="gold">
            <Link to="/yangiliklar">
              <FaArrowLeftLong /> {t('pages.news.title')}
            </Link>
          </Button>
        </section>
      </>
    )
  }

  const cat = newsCategories.find((c) => c.key === item.category)
  const related = news.filter((n) => n.slug !== item.slug).slice(0, 3)

  return (
    <>
      <Seo
        title={tl(item.title)}
        description={tl(item.excerpt)}
        image={item.image}
        path={`/yangiliklar/${item.slug}`}
      />
      <PageHeader
        title={tl(item.title)}
        crumbs={[
          { label: t('pages.news.title'), to: '/yangiliklar' },
          { label: tl(item.title) },
        ]}
      />

      <article className="container-site max-w-3xl py-14">
        <div className="mb-6 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          {cat && <Badge variant="gold">{tl(cat.label)}</Badge>}
          <span className="flex items-center gap-1.5">
            <FaRegCalendar className="size-3.5" />
            <time dateTime={item.date}>{fmt(item.date)}</time>
          </span>
          <Badge variant="muted">{t('common.placeholderNote')}</Badge>
        </div>

        <div className="overflow-hidden rounded-xl border border-border">
          <img
            src={item.image}
            alt={tl(item.title)}
            width={1280}
            height={640}
            className="aspect-[16/8] w-full object-cover"
            loading="eager"
            decoding="async"
          />
        </div>

        <div className="prose mt-8 max-w-none">
          <p className="text-lg leading-relaxed text-foreground/90">{tl(item.body)}</p>
        </div>

        <Button asChild variant="link" className="mt-8 px-0 text-gold-700">
          <Link to="/yangiliklar">
            <FaArrowLeftLong /> {t('pages.news.title')}
          </Link>
        </Button>
      </article>

      <section className="border-t border-border bg-secondary/40 py-14">
        <div className="container-site">
          <h2 className="mb-6 font-serif text-xl font-semibold">{t('home.newsTitle')}</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((n) => (
              <NewsCard key={n.slug} item={n} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
