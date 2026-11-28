import * as React from 'react'
import { useTranslation } from 'react-i18next'
import { Calendar } from '@mantine/dates'
import dayjs from 'dayjs'
import { FaRegCalendarCheck, FaClock, FaLocationDot } from 'react-icons/fa6'
import { Seo } from '@/components/common/Seo'
import { PageHeader } from '@/components/common/PageHeader'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { events } from '@/data/events'
import { useLocalized } from '@/lib/useLocalized'
import { useFormatDate } from '@/lib/useFormatDate'

const iso = (d: string | Date) =>
  typeof d === 'string' ? d.slice(0, 10) : dayjs(d).format('YYYY-MM-DD')

export default function Events() {
  const { t } = useTranslation()
  const tl = useLocalized()
  const fmt = useFormatDate()

  const eventDates = React.useMemo(() => new Set(events.map((e) => e.date)), [])
  const [selected, setSelected] = React.useState<string>(
    [...events].sort((a, b) => a.date.localeCompare(b.date))[0]?.date ?? '',
  )

  const dayEvents = events.filter((e) => e.date === selected)

  return (
    <>
      <Seo title={t('pages.events.title')} description={t('pages.events.lead')} path="/tadbirlar" />
      <PageHeader
        title={t('pages.events.title')}
        lead={t('pages.events.lead')}
        crumbs={[{ label: t('pages.events.title') }]}
      />

      <section className="container-site grid gap-10 py-14 lg:grid-cols-[auto_1fr]">
        <Card className="mx-auto w-fit p-4">
          <Calendar
            defaultDate={selected || undefined}
            getDayProps={(date) => {
              const d = iso(date)
              return {
                selected: d === selected,
                onClick: () => setSelected(d),
              }
            }}
            renderDay={(date) => {
              const d = iso(date)
              const day = new Date(d).getDate()
              return (
                <div className="relative flex size-full items-center justify-center">
                  {day}
                  {eventDates.has(d) && (
                    <span className="absolute bottom-1 size-1.5 rounded-full bg-gold-500" />
                  )}
                </div>
              )
            }}
          />
          <p className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
            <span className="size-1.5 rounded-full bg-gold-500" /> {t('pages.events.title')}
          </p>
        </Card>

        <div>
          <h2 className="mb-1 font-serif text-xl font-semibold">
            {t('pages.events.selectedDay')}
          </h2>
          <p className="mb-6 text-sm text-gold-700">{selected && fmt(selected)}</p>

          {dayEvents.length === 0 ? (
            <p className="rounded-lg border border-dashed border-border p-6 text-center text-muted-foreground">
              {t('pages.events.noEvents')}
            </p>
          ) : (
            <ul className="space-y-4">
              {dayEvents.map((e, i) => (
                <li key={i}>
                  <Card className="flex gap-4 p-5">
                    <FaRegCalendarCheck className="mt-1 size-6 shrink-0 text-gold-600" />
                    <div>
                      <h3 className="font-semibold">{tl(e.title)}</h3>
                      <div className="mt-1 flex flex-wrap gap-4 text-sm text-muted-foreground">
                        {e.time && (
                          <span className="flex items-center gap-1.5">
                            <FaClock className="size-3.5" /> {e.time}
                          </span>
                        )}
                        {e.place && (
                          <span className="flex items-center gap-1.5">
                            <FaLocationDot className="size-3.5" /> {tl(e.place)}
                          </span>
                        )}
                      </div>
                      <Badge variant="muted" className="mt-2">
                        {t('common.placeholderNote')}
                      </Badge>
                    </div>
                  </Card>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  )
}
