import { useTranslation } from 'react-i18next'
import {
  FaStar,
  FaGraduationCap,
  FaWheelchair,
  FaShieldHalved,
  FaHandshake,
  FaBuildingColumns,
} from 'react-icons/fa6'
import { Seo } from '@/components/common/Seo'
import { PageHeader } from '@/components/common/PageHeader'
import { SectionTitle } from '@/components/common/SectionTitle'
import { StatCounter } from '@/components/common/StatCounter'
import { Reveal } from '@/components/common/Reveal'
import { Card, CardContent } from '@/components/ui/card'
import { SmartImage } from '@/components/common/SmartImage'
import { school, schoolStats } from '@/data/school'
import { images } from '@/data/images'
import { useLocalized } from '@/lib/useLocalized'
import type { Localized } from '@/data/school'

interface Milestone {
  year: string
  title: Localized
  text: Localized
  placeholder?: boolean
}

const milestones: Milestone[] = [
  {
    year: '1991',
    title: { uz: 'Maktab tashkil etildi', ru: 'Школа основана', en: 'School founded' },
    text: {
      uz: 'Buxoro viloyatida 43-umumiy o‘rta ta’lim maktabi o‘z faoliyatini boshladi.',
      ru: 'В Бухарской области начала работу общеобразовательная школа №43.',
      en: 'Secondary School No. 43 began operating in the Bukhara Region.',
    },
  },
  {
    year: '2000+',
    title: { uz: 'Rivojlanish yillari', ru: 'Годы развития', en: 'Years of growth' },
    text: {
      uz: 'O‘quvchilar soni ortib, moddiy-texnik baza mustahkamlandi. [batafsil to‘ldiriladi]',
      ru: 'Выросло число учащихся, укрепилась материально-техническая база. [детали заполняются]',
      en: 'Student numbers grew and facilities were strengthened. [details to be filled]',
    },
    placeholder: true,
  },
  {
    year: '2020+',
    title: { uz: 'Zamonaviylashtirish', ru: 'Модернизация', en: 'Modernisation' },
    text: {
      uz: 'Bino ta’mirlandi, zamonaviy sharoitlar yaratildi, raqamli ta’lim joriy etildi.',
      ru: 'Здание отремонтировано, созданы современные условия, внедрено цифровое обучение.',
      en: 'The building was renovated, modern facilities were created and digital learning introduced.',
    },
    placeholder: true,
  },
  {
    year: '2025',
    title: { uz: 'Inklyuziv muhit', ru: 'Инклюзивная среда', en: 'Inclusive environment' },
    text: {
      uz: 'Pandus, taktil yo‘laklar va tutqichlar o‘rnatilib, muhit barcha uchun qulay bo‘ldi.',
      ru: 'Установлены пандус, тактильные линии и поручни — среда стала удобной для всех.',
      en: 'A ramp, tactile lines and handrails were installed, making the space accessible to all.',
    },
  },
]

export default function About() {
  const { t } = useTranslation()
  const tl = useLocalized()

  const values = [
    { icon: FaGraduationCap, key: 'quality' },
    { icon: FaWheelchair, key: 'inclusive' },
    { icon: FaShieldHalved, key: 'safety' },
    { icon: FaHandshake, key: 'respect' },
  ] as const

  return (
    <>
      <Seo title={t('pages.about.title')} description={t('pages.about.lead')} path="/maktab-haqida" />
      <PageHeader
        title={t('pages.about.title')}
        lead={t('pages.about.lead')}
        crumbs={[{ label: t('pages.about.title') }]}
      />

      {/* Intro */}
      <section className="container-site grid items-center gap-10 py-14 lg:grid-cols-2">
        <Reveal>
          <div className="overflow-hidden rounded-xl border border-border shadow-sm">
            <SmartImage image={images.fasad3} className="aspect-[4/3]" />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div>
            <SectionTitle title={tl(school.fullName)} align="left" />
            <p className="text-lg leading-relaxed text-foreground/90">
              {t('pages.about.mission')}
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4">
              {schoolStats.slice(0, 4).map((s) => (
                <div key={tl(s.label)} className="rounded-lg border border-border p-4">
                  <p className="font-serif text-2xl font-bold text-navy-800 dark:text-gold-200">
                    <StatCounter value={s.value} suffix={s.suffix} />
                  </p>
                  <p className="text-xs text-muted-foreground">{tl(s.label)}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Tarix — DaisyUI timeline */}
      <section className="border-y border-border bg-secondary/40 py-14">
        <div className="container-site">
          <SectionTitle title={t('pages.about.historyTitle')} />
          <ul className="timeline timeline-vertical timeline-compact md:timeline-horizontal">
            {milestones.map((m, i) => (
              <li key={m.year}>
                {i > 0 && <hr className="bg-gold-500/50" />}
                <div className="timeline-start font-serif text-lg font-bold text-gold-700">
                  {m.year}
                </div>
                <div className="timeline-middle">
                  <span className="flex size-8 items-center justify-center rounded-full bg-navy-800 text-gold-300">
                    <FaStar className="size-3.5" />
                  </span>
                </div>
                <div className="timeline-end timeline-box mb-6 max-w-xs border-border bg-card md:mb-0">
                  <p className="font-semibold">{tl(m.title)}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{tl(m.text)}</p>
                  {m.placeholder && (
                    <p className="mt-1 text-[10px] text-gold-700/70">
                      * {t('common.placeholderNote')}
                    </p>
                  )}
                </div>
                {i < milestones.length - 1 && <hr className="bg-gold-500/50" />}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Qadriyatlar */}
      <section className="container-site py-14">
        <SectionTitle
          title={t('pages.about.missionTitle')}
          subtitle={t('pages.about.mission')}
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ icon: Icon, key }, i) => (
            <Reveal key={key} delay={i * 0.08}>
              <Card className="h-full glass-soft lift text-center">
                <CardContent className="flex flex-col items-center p-6 pt-6">
                  <span className="mb-4 flex size-14 items-center justify-center rounded-full bg-gold-500/15 text-gold-600">
                    <Icon className="size-6" />
                  </span>
                  <h3 className="mb-1 text-lg font-semibold">
                    {t(`pages.about.values.${key}`)}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {t(`pages.about.values.${key}Text`)}
                  </p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Infratuzilma teaser */}
      <section className="border-t border-border bg-navy-900 py-12 text-white">
        <div className="container-site flex flex-col items-center gap-3 text-center">
          <FaBuildingColumns className="size-8 text-gold-400" />
          <h2 className="font-serif text-xl font-semibold text-white">
            {t('pages.infrastructure.title')}
          </h2>
          <p className="max-w-xl text-navy-100">{t('pages.infrastructure.inclusiveText')}</p>
        </div>
      </section>
    </>
  )
}
