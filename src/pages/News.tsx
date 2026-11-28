import * as React from 'react'
import { useTranslation } from 'react-i18next'
import Pagination from '@mui/material/Pagination'
import { Seo } from '@/components/common/Seo'
import { PageHeader } from '@/components/common/PageHeader'
import { NewsCard } from '@/components/common/NewsCard'
import { Reveal } from '@/components/common/Reveal'
import { news, newsCategories, type NewsCategory } from '@/data/news'
import { useLocalized } from '@/lib/useLocalized'
import { cn } from '@/lib/utils'

const PAGE_SIZE = 6

export default function News() {
  const { t } = useTranslation()
  const tl = useLocalized()
  const [cat, setCat] = React.useState<NewsCategory | 'all'>('all')
  const [page, setPage] = React.useState(1)

  const sorted = React.useMemo(
    () => [...news].sort((a, b) => b.date.localeCompare(a.date)),
    [],
  )
  const filtered = React.useMemo(
    () => (cat === 'all' ? sorted : sorted.filter((n) => n.category === cat)),
    [sorted, cat],
  )

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const current = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const changeCat = (c: NewsCategory | 'all') => {
    setCat(c)
    setPage(1)
  }

  return (
    <>
      <Seo title={t('pages.news.title')} description={t('pages.news.lead')} path="/yangiliklar" />
      <PageHeader
        title={t('pages.news.title')}
        lead={t('pages.news.lead')}
        crumbs={[{ label: t('pages.news.title') }]}
      />

      <section className="container-site py-14">
        {/* Kategoriya filtri (chip) */}
        <div className="mb-8 flex flex-wrap gap-2">
          <FilterChip active={cat === 'all'} onClick={() => changeCat('all')}>
            {t('common.all')}
          </FilterChip>
          {newsCategories.map((c) => (
            <FilterChip key={c.key} active={cat === c.key} onClick={() => changeCat(c.key)}>
              {tl(c.label)}
            </FilterChip>
          ))}
        </div>

        {current.length === 0 ? (
          <p className="py-16 text-center text-muted-foreground">{t('common.noResults')}</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {current.map((item, i) => (
              <Reveal key={item.slug} delay={i * 0.06}>
                <NewsCard item={item} />
              </Reveal>
            ))}
          </div>
        )}

        {pageCount > 1 && (
          <div className="mt-10 flex justify-center">
            <Pagination
              count={pageCount}
              page={page}
              onChange={(_, p) => setPage(p)}
              color="primary"
              shape="rounded"
            />
          </div>
        )}
      </section>
    </>
  )
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'rounded-full border px-4 py-1.5 text-sm font-medium transition-colors',
        active
          ? 'border-gold-600 bg-gold-600 text-white'
          : 'border-border bg-transparent text-foreground hover:bg-secondary',
      )}
    >
      {children}
    </button>
  )
}
