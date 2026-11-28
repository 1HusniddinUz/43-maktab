import * as React from 'react'
import { useTranslation } from 'react-i18next'
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material'
import {
  FaFlask,
  FaFutbol,
  FaPalette,
  FaLaptopCode,
  FaBookOpen,
  FaTrophy,
  FaMusic,
} from 'react-icons/fa6'
import { Seo } from '@/components/common/Seo'
import { PageHeader } from '@/components/common/PageHeader'
import { SectionTitle } from '@/components/common/SectionTitle'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  schedule,
  scheduleClasses,
  dayNames,
  lessonTimes,
  type ClassName,
} from '@/data/schedule'
import { useLocalized } from '@/lib/useLocalized'

const clubs = [
  { icon: FaFutbol, uz: 'Sport (futbol, shaxmat)', ru: 'Спорт (футбол, шахматы)', en: 'Sports (football, chess)' },
  { icon: FaPalette, uz: 'Tasviriy san’at', ru: 'Изобразительное искусство', en: 'Fine arts' },
  { icon: FaMusic, uz: 'Musiqa va xor', ru: 'Музыка и хор', en: 'Music & choir' },
  { icon: FaLaptopCode, uz: 'Informatika / robototexnika', ru: 'Информатика / робототехника', en: 'IT / robotics' },
  { icon: FaFlask, uz: 'Aniq fanlar to‘garagi', ru: 'Кружок точных наук', en: 'Exact sciences club' },
  { icon: FaBookOpen, uz: 'Til o‘rganish', ru: 'Изучение языков', en: 'Language learning' },
]

export default function Students() {
  const { t } = useTranslation()
  const tl = useLocalized()
  const [cls, setCls] = React.useState<ClassName>(scheduleClasses[1])

  const rows = schedule[cls]
  const cell = (order: number, day: number) =>
    rows.find((r) => r.order === order && r.day === day)?.subject

  return (
    <>
      <Seo title={t('pages.students.title')} description={t('pages.students.lead')} path="/oquvchilarga" />
      <PageHeader
        title={t('pages.students.title')}
        lead={t('pages.students.lead')}
        crumbs={[{ label: t('pages.students.title') }]}
      />

      {/* Dars jadvali */}
      <section className="container-site py-14">
        <SectionTitle title={t('pages.students.scheduleTitle')} align="left" />
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <span className="text-sm text-muted-foreground">{t('pages.students.selectClass')}:</span>
          <Tabs value={cls} onValueChange={(v) => setCls(v as ClassName)}>
            <TabsList>
              {scheduleClasses.map((c) => (
                <TabsTrigger key={c} value={c}>
                  {c}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
          <Badge variant="muted">{t('common.placeholderNote')}</Badge>
        </div>

        <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: 2 }}>
          <Table size="small" aria-label={t('pages.students.scheduleTitle')}>
            <TableHead>
              <TableRow sx={{ '& th': { fontWeight: 700, whiteSpace: 'nowrap' } }}>
                <TableCell>{t('pages.students.colTime')}</TableCell>
                {dayNames.map((d, i) => (
                  <TableCell key={i}>{tl(d)}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {lessonTimes.map((time, i) => {
                const order = i + 1
                return (
                  <TableRow key={order} hover>
                    <TableCell sx={{ whiteSpace: 'nowrap', color: 'text.secondary' }}>
                      {time}
                    </TableCell>
                    {dayNames.map((_, di) => {
                      const subject = cell(order, di + 1)
                      return (
                        <TableCell key={di}>{subject ? tl(subject) : '—'}</TableCell>
                      )
                    })}
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </section>

      {/* To'garaklar */}
      <section className="border-y border-border bg-secondary/40 py-14">
        <div className="container-site">
          <SectionTitle title={t('pages.students.clubsTitle')} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {clubs.map((c, i) => {
              const Icon = c.icon
              return (
                <Card key={i} className="flex items-center gap-4 p-5">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-gold-500/15 text-gold-600">
                    <Icon className="size-5" />
                  </span>
                  <span className="font-medium">{tl({ uz: c.uz, ru: c.ru, en: c.en })}</span>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Olimpiada + Kutubxona */}
      <section className="container-site grid gap-6 py-14 md:grid-cols-2">
        <Card>
          <CardContent className="p-6">
            <div className="mb-3 flex items-center gap-3">
              <FaTrophy className="size-6 text-gold-600" />
              <h3 className="font-serif text-lg font-semibold">
                {t('pages.students.olympiadsTitle')}
              </h3>
            </div>
            <p className="text-muted-foreground">
              {tl({
                uz: 'O‘quvchilarimiz fan olimpiadalari, tanlovlar va ko‘rik-tanlovlarda muntazam ishtirok etadi. Natijalar “Yangiliklar” bo‘limida e’lon qilinadi.',
                ru: 'Наши ученики регулярно участвуют в олимпиадах, конкурсах и смотрах. Результаты публикуются в разделе «Новости».',
                en: 'Our students regularly take part in olympiads and contests. Results are published in the “News” section.',
              })}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="mb-3 flex items-center gap-3">
              <FaBookOpen className="size-6 text-gold-600" />
              <h3 className="font-serif text-lg font-semibold">
                {t('pages.students.libraryTitle')}
              </h3>
            </div>
            <p className="text-muted-foreground">
              {tl({
                uz: 'Maktab kutubxonasi darsliklar, badiiy va ilmiy adabiyot bilan ta’minlangan. O‘quvchilar o‘qish zalidan foydalanishlari mumkin.',
                ru: 'Школьная библиотека обеспечена учебниками, художественной и научной литературой. Ученики могут пользоваться читальным залом.',
                en: 'The school library is stocked with textbooks and fiction and scientific literature. Students may use the reading room.',
              })}
            </p>
          </CardContent>
        </Card>
      </section>
    </>
  )
}
