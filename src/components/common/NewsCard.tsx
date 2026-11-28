import { Link } from 'react-router-dom'
import { FaArrowRightLong, FaRegCalendar } from 'react-icons/fa6'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useLocalized } from '@/lib/useLocalized'
import { useFormatDate } from '@/lib/useFormatDate'
import { newsCategories, type NewsItem } from '@/data/news'
import { useTranslation } from 'react-i18next'

export function NewsCard({ item }: { item: NewsItem }) {
  const t = useLocalized()
  const { t: tr } = useTranslation()
  const fmt = useFormatDate()
  const cat = newsCategories.find((c) => c.key === item.category)

  return (
    <Card className="group glass-soft lift flex h-full flex-col overflow-hidden">
      <Link
        to={`/yangiliklar/${item.slug}`}
        className="relative block aspect-[16/10] overflow-hidden"
      >
        <img
          src={item.image}
          alt=""
          width={1280}
          height={720}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {cat && (
          <Badge className="absolute left-3 top-3 bg-gold-600 text-white">
            {t(cat.label)}
          </Badge>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center gap-1.5 text-xs text-muted-foreground">
          <FaRegCalendar className="size-3.5" />
          <time dateTime={item.date}>{fmt(item.date)}</time>
        </div>
        <h3 className="mb-2 text-lg leading-snug font-semibold">
          <Link to={`/yangiliklar/${item.slug}`} className="hover:text-gold-700">
            {t(item.title)}
          </Link>
        </h3>
        <p className="mb-4 line-clamp-3 text-sm text-muted-foreground">{t(item.excerpt)}</p>
        <Link
          to={`/yangiliklar/${item.slug}`}
          className="mt-auto inline-flex items-center gap-2 text-sm font-medium text-gold-700 hover:gap-3 transition-all"
        >
          {tr('common.readMore')} <FaArrowRightLong className="size-3.5" />
        </Link>
      </div>
    </Card>
  )
}
