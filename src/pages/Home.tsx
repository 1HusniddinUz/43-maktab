import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Carousel } from '@mantine/carousel'
import {
  FaArrowRightLong,
  FaPhone,
  FaQuoteLeft,
  FaRegCalendar,
  FaLocationDot,
} from 'react-icons/fa6'
import { Seo } from '@/components/common/Seo'
import { Reveal } from '@/components/common/Reveal'
import { SectionTitle } from '@/components/common/SectionTitle'
import { StatCounter } from '@/components/common/StatCounter'
import { NewsCard } from '@/components/common/NewsCard'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { school, schoolStats } from '@/data/school'
import { images, galleryImages } from '@/data/images'
import { news } from '@/data/news'
import { events } from '@/data/events'
import { useLocalized } from '@/lib/useLocalized'
import { useFormatDate } from '@/lib/useFormatDate'

const heroSlides = [images.fasad1, images.fasad3, images.hovli, images.foye2]

export default function Home() {
  const { t } = useTranslation()
  const tl = useLocalized()
  const fmt = useFormatDate()

  const latestNews = news.slice(0, 3)
  const upcoming = [...events]
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 4)

  return (
    <>
      <Seo title={school.shortName} description={t('site.fullName')} path="/" />

      {/* HERO */}
      <section className="relative">
        <Carousel
          withIndicators
          emblaOptions={{ loop: true, align: 'start' }}
          className="[&_.mantine-Carousel-indicator]:bg-white/60 [&_.mantine-Carousel-indicator[data-active]]:bg-gold-400"
        >
          {heroSlides.map((img) => (
            <Carousel.Slide key={img.src}>
              <div className="relative h-[72vh] max-h-[640px] min-h-[420px] w-full">
                <img
                  src={img.src}
                  alt={tl(img.alt)}
                  width={img.width}
                  height={img.height}
                  className="h-full w-full object-cover"
                  loading="eager"
                  fetchPriority="high"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-900/55 to-navy-900/30" />
              </div>
            </Carousel.Slide>
          ))}
        </Carousel>

        {/* Overlay content */}
        <div className="pointer-events-none absolute inset-0 flex items-center">
          <div className="container-site">
            <div className="pointer-events-auto max-w-2xl rounded-2xl border border-white/15 bg-navy-950/35 p-6 text-white backdrop-blur-md md:p-8">
              <Badge className="mb-4 bg-gold-600 text-white">
                {t('home.heroBadge')}
              </Badge>
              <h1 className="font-serif text-4xl font-bold leading-tight text-white drop-shadow md:text-6xl">
                {tl(school.fullName)}
              </h1>
              <div className="gold-divider my-5">
                <span className="inline-block size-1.5 rotate-45 bg-gold-400" />
              </div>
              <p className="max-w-xl text-lg text-navy-100 drop-shadow md:text-xl">
                «{tl(school.motto)}»
              </p>
              <p className="mt-2 text-sm text-gold-200">— {school.mottoAuthor}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button asChild variant="gold" size="lg">
                  <Link to="/maktab-haqida">
                    {t('home.heroCtaAbout')} <FaArrowRightLong />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white/40 bg-white/5 text-white backdrop-blur hover:bg-white/15"
                >
                  <Link to="/aloqa">{t('home.heroCtaContact')}</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS — DaisyUI */}
      <section className="border-b border-border">
        <div className="container-site py-12">
          <div className="stats stats-vertical glass w-full rounded-2xl border border-white/40 sm:stats-horizontal">
            {schoolStats.map((s) => (
              <div key={tl(s.label)} className="stat place-items-center">
                <div className="stat-title text-muted-foreground">{tl(s.label)}</div>
                <div className="stat-value font-serif text-3xl text-navy-800 md:text-4xl dark:text-gold-200">
                  <StatCounter value={s.value} suffix={s.suffix} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DIREKTOR MUROJAATI */}
      <section className="container-site py-14 md:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="relative mx-auto max-w-sm">
              <div className="absolute -inset-3 -z-10 rounded-xl border border-gold-500/40" />
              <div className="aspect-[4/5] overflow-hidden rounded-xl bg-navy-800">
                <div className="flex h-full flex-col items-center justify-center p-8 text-center text-white">
                  <div className="mb-4 flex size-28 items-center justify-center rounded-full border-2 border-gold-500 font-serif text-4xl font-bold text-gold-200">
                    {school.director.name
                      .split(' ')
                      .map((w) => w[0])
                      .join('')}
                  </div>
                  <p className="font-serif text-xl font-semibold">{school.director.name}</p>
                  <p className="text-sm text-navy-200">{tl(school.director.role)}</p>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div>
              <SectionTitle title={t('home.directorTitle')} align="left" />
              <FaQuoteLeft className="mb-3 size-8 text-gold-500/60" />
              <p className="text-lg leading-relaxed text-foreground/90">
                {t('home.directorText')}
              </p>
              <p className="mt-3 font-script text-4xl leading-none text-accent">
                {school.director.name}
              </p>
              <Button asChild variant="link" className="mt-2 px-0 text-gold-700">
                <Link to="/rahbariyat">
                  {t('nav.leadership')} <FaArrowRightLong />
                </Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* YANGILIKLAR */}
      <section className="border-y border-border bg-secondary/40 py-14 md:py-20">
        <div className="container-site">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <SectionTitle title={t('home.newsTitle')} align="left" className="mb-0" />
            <Button asChild variant="outline">
              <Link to="/yangiliklar">
                {t('home.newsAll')} <FaArrowRightLong />
              </Link>
            </Button>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {latestNews.map((item, i) => (
              <Reveal key={item.slug} delay={i * 0.08}>
                <NewsCard item={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TADBIRLAR + GALEREYA */}
      <section className="container-site grid gap-12 py-14 md:py-20 lg:grid-cols-2">
        {/* Tadbirlar */}
        <div>
          <SectionTitle title={t('home.eventsTitle')} align="left" />
          <ul className="space-y-3">
            {upcoming.map((e) => (
              <li key={e.date}>
                <Card className="flex items-center gap-4 p-4">
                  <div className="flex size-14 shrink-0 flex-col items-center justify-center rounded-lg bg-navy-800 text-white">
                    <span className="text-lg font-bold leading-none">
                      {new Date(e.date).getDate()}
                    </span>
                    <span className="text-[10px] uppercase">
                      {new Date(e.date).toLocaleDateString('uz-UZ', { month: 'short' })}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-medium">{tl(e.title)}</p>
                    <p className="flex items-center gap-2 text-xs text-muted-foreground">
                      <FaRegCalendar className="size-3" /> {fmt(e.date)}
                      {e.time ? ` · ${e.time}` : ''}
                    </p>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
          <Button asChild variant="link" className="mt-4 px-0 text-gold-700">
            <Link to="/tadbirlar">
              {t('home.eventsAll')} <FaArrowRightLong />
            </Link>
          </Button>
        </div>

        {/* Galereya preview */}
        <div>
          <SectionTitle title={t('home.galleryTitle')} align="left" />
          <div className="grid grid-cols-2 gap-3">
            {galleryImages.slice(0, 4).map((img, i) => (
              <Link
                key={img.src}
                to="/galereya"
                className={`group relative overflow-hidden rounded-lg ${
                  i === 0 ? 'col-span-2 aspect-[16/9]' : 'aspect-square'
                }`}
              >
                <img
                  src={img.src}
                  alt={tl(img.alt)}
                  width={img.width}
                  height={img.height}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-navy-950/0 transition-colors group-hover:bg-navy-950/20" />
              </Link>
            ))}
          </div>
          <Button asChild variant="link" className="mt-4 px-0 text-gold-700">
            <Link to="/galereya">
              {t('home.galleryAll')} <FaArrowRightLong />
            </Link>
          </Button>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="relative overflow-hidden bg-navy-800 text-white">
        <div aria-hidden className="absolute inset-0 flag-stripe opacity-10" />
        <div className="container-site relative flex flex-col items-center gap-6 py-14 text-center">
          <h2 className="font-serif text-2xl font-semibold text-white md:text-3xl">
            {t('home.contactTitle')}
          </h2>
          <p className="max-w-xl text-navy-100">{t('home.contactText')}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild variant="gold" size="lg">
              <a href={school.phoneHref}>
                <FaPhone /> {school.phone}
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/40 text-white hover:bg-white/15"
            >
              <a href={school.map} target="_blank" rel="noreferrer noopener">
                <FaLocationDot /> {t('common.viewOnMap')}
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
