import * as React from 'react'
import { useTranslation } from 'react-i18next'
import { Dialog, DialogPanel, DialogBackdrop } from '@headlessui/react'
import { FaChevronLeft, FaChevronRight, FaXmark, FaMagnifyingGlassPlus } from 'react-icons/fa6'
import { Seo } from '@/components/common/Seo'
import { PageHeader } from '@/components/common/PageHeader'
import { galleryImages, type SchoolImage } from '@/data/images'
import { useLocalized } from '@/lib/useLocalized'
import { cn } from '@/lib/utils'

type Cat = 'all' | SchoolImage['category']
const cats: Cat[] = ['all', 'bino', 'foye', 'hovli', 'infratuzilma']

export default function Gallery() {
  const { t } = useTranslation()
  const tl = useLocalized()
  const [cat, setCat] = React.useState<Cat>('all')
  const [index, setIndex] = React.useState<number | null>(null)

  const filtered = React.useMemo(
    () => (cat === 'all' ? galleryImages : galleryImages.filter((i) => i.category === cat)),
    [cat],
  )

  const open = index !== null
  const close = () => setIndex(null)
  const prev = React.useCallback(
    () => setIndex((i) => (i === null ? i : (i - 1 + filtered.length) % filtered.length)),
    [filtered.length],
  )
  const next = React.useCallback(
    () => setIndex((i) => (i === null ? i : (i + 1) % filtered.length)),
    [filtered.length],
  )

  React.useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prev()
      else if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, prev, next])

  const activeImage = index !== null ? filtered[index] : null

  return (
    <>
      <Seo title={t('pages.gallery.title')} description={t('pages.gallery.lead')} path="/galereya" />
      <PageHeader
        title={t('pages.gallery.title')}
        lead={t('pages.gallery.lead')}
        crumbs={[{ label: t('pages.gallery.title') }]}
      />

      <section className="container-site py-14">
        {/* Filtrlar */}
        <div className="mb-8 flex flex-wrap gap-2">
          {cats.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              aria-pressed={cat === c}
              className={cn(
                'rounded-full border px-4 py-1.5 text-sm font-medium transition-colors',
                cat === c
                  ? 'border-gold-600 bg-gold-600 text-white'
                  : 'border-border hover:bg-secondary',
              )}
            >
              {t(`pages.gallery.${c}`)}
            </button>
          ))}
        </div>

        {/* Masonry grid */}
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
          {filtered.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setIndex(i)}
              className="group relative block w-full overflow-hidden rounded-xl border border-border focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
            >
              <img
                src={img.src}
                alt={tl(img.alt)}
                width={img.width}
                height={img.height}
                loading="lazy"
                decoding="async"
                className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-navy-950/0 text-white opacity-0 transition-all group-hover:bg-navy-950/40 group-hover:opacity-100">
                <FaMagnifyingGlassPlus className="size-7" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      <Dialog open={open} onClose={close} className="relative z-[60]">
        <DialogBackdrop className="fixed inset-0 bg-navy-950/90 backdrop-blur-sm" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <DialogPanel className="relative max-h-full w-full max-w-5xl">
            <div className="flex items-center justify-between pb-3 text-white">
              <p className="text-sm text-navy-100">
                {index !== null ? index + 1 : 0} / {filtered.length}
              </p>
              <button
                type="button"
                onClick={close}
                aria-label="Yopish"
                className="rounded-full bg-white/10 p-2 hover:bg-white/20"
              >
                <FaXmark className="size-5" />
              </button>
            </div>
            {activeImage && (
              <figure className="overflow-hidden rounded-lg">
                <img
                  src={activeImage.src}
                  alt={tl(activeImage.alt)}
                  className="mx-auto max-h-[75vh] w-auto object-contain"
                />
                <figcaption className="mt-3 text-center text-sm text-navy-100">
                  {tl(activeImage.alt)}
                </figcaption>
              </figure>
            )}

            <button
              type="button"
              onClick={prev}
              aria-label="Oldingi"
              className="absolute left-0 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
            >
              <FaChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Keyingi"
              className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
            >
              <FaChevronRight className="size-5" />
            </button>
          </DialogPanel>
        </div>
      </Dialog>
    </>
  )
}
