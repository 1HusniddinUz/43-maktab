import { useTranslation } from 'react-i18next'
import {
  FaChalkboard,
  FaDumbbell,
  FaUtensils,
  FaWheelchair,
  FaTree,
  FaFlask,
} from 'react-icons/fa6'
import { Seo } from '@/components/common/Seo'
import { PageHeader } from '@/components/common/PageHeader'
import { SectionTitle } from '@/components/common/SectionTitle'
import { Reveal } from '@/components/common/Reveal'
import { SmartImage } from '@/components/common/SmartImage'
import { Card, CardContent } from '@/components/ui/card'
import { images } from '@/data/images'
import { useLocalized } from '@/lib/useLocalized'
import type { Localized } from '@/data/school'

const facilities: { icon: typeof FaChalkboard; title: Localized; text: Localized }[] = [
  {
    icon: FaChalkboard,
    title: { uz: 'Sinfxonalar', ru: 'Классы', en: 'Classrooms' },
    text: {
      uz: 'Yorug‘ va zamonaviy jihozlangan sinfxonalar.',
      ru: 'Светлые и современно оснащённые классы.',
      en: 'Bright, modern, well-equipped classrooms.',
    },
  },
  {
    icon: FaFlask,
    title: { uz: 'Laboratoriyalar', ru: 'Лаборатории', en: 'Laboratories' },
    text: {
      uz: 'Fizika, kimyo va biologiya laboratoriyalari.',
      ru: 'Лаборатории физики, химии и биологии.',
      en: 'Physics, chemistry and biology labs.',
    },
  },
  {
    icon: FaDumbbell,
    title: { uz: 'Sport zali', ru: 'Спортзал', en: 'Sports hall' },
    text: {
      uz: 'Jismoniy tarbiya va sport mashg‘ulotlari uchun zal.',
      ru: 'Зал для физкультуры и спортивных занятий.',
      en: 'A hall for PE and sports activities.',
    },
  },
  {
    icon: FaUtensils,
    title: { uz: 'Oshxona', ru: 'Столовая', en: 'Canteen' },
    text: {
      uz: 'Issiq ovqatlanish uchun oshxona.',
      ru: 'Столовая для горячего питания.',
      en: 'A canteen for hot meals.',
    },
  },
]

export default function Infrastructure() {
  const { t } = useTranslation()
  const tl = useLocalized()

  return (
    <>
      <Seo title={t('pages.infrastructure.title')} description={t('pages.infrastructure.lead')} path="/infratuzilma" />
      <PageHeader
        title={t('pages.infrastructure.title')}
        lead={t('pages.infrastructure.lead')}
        crumbs={[{ label: t('pages.infrastructure.title') }]}
      />

      {/* Facilities */}
      <section className="container-site py-14">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {facilities.map((f, i) => {
            const Icon = f.icon
            return (
              <Reveal key={i} delay={i * 0.07}>
                <Card className="h-full glass-soft lift">
                  <CardContent className="p-6">
                    <span className="mb-4 flex size-12 items-center justify-center rounded-lg bg-navy-800 text-sage-200">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="mb-1 font-semibold">{tl(f.title)}</h3>
                    <p className="text-sm text-muted-foreground">{tl(f.text)}</p>
                  </CardContent>
                </Card>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* Inklyuziv muhit */}
      <section className="border-y border-border bg-secondary/40 py-14">
        <div className="container-site grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2 overflow-hidden rounded-xl border border-border">
                <SmartImage image={images.yolak} className="aspect-[16/10]" />
              </div>
              <div className="overflow-hidden rounded-xl border border-border">
                <SmartImage image={images.fasad1} className="aspect-square" />
              </div>
              <div className="overflow-hidden rounded-xl border border-border">
                <SmartImage image={images.foye1} className="aspect-square" />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div>
              <span className="mb-3 inline-flex size-14 items-center justify-center rounded-full bg-gold-500/15 text-gold-600">
                <FaWheelchair className="size-6" />
              </span>
              <SectionTitle title={t('pages.infrastructure.inclusiveTitle')} align="left" />
              <p className="text-lg leading-relaxed text-foreground/90">
                {t('pages.infrastructure.inclusiveText')}
              </p>
              <ul className="mt-5 space-y-2 text-foreground/90">
                {[
                  { uz: 'Kirishda nogironlar aravachasi uchun pandus', ru: 'Пандус для колясок на входе', en: 'Wheelchair ramp at the entrance' },
                  { uz: 'Koridorlarda taktil sariq yo‘lak', ru: 'Тактильная жёлтая линия в коридорах', en: 'Tactile yellow line in corridors' },
                  { uz: 'Devor bo‘ylab ushlagichlar (tutqichlar)', ru: 'Поручни вдоль стен', en: 'Handrails along the walls' },
                ].map((item, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold-500" />
                    {tl(item)}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Obodonlashtirish */}
      <section className="container-site grid items-center gap-10 py-14 lg:grid-cols-2">
        <Reveal delay={0.1} className="order-2 lg:order-1">
          <div>
            <span className="mb-3 inline-flex size-14 items-center justify-center rounded-full bg-gold-500/15 text-gold-600">
              <FaTree className="size-6" />
            </span>
            <SectionTitle title={t('pages.infrastructure.groundsTitle')} align="left" />
            <p className="text-lg leading-relaxed text-foreground/90">
              {tl({
                uz: 'Maktab hududida ko‘kalamzorlashtirilgan hovli, gul tuvaklari, qarag‘aylar va ko‘cha bo‘ylab xavfsiz to‘siq joylashgan. Obod muhit o‘quvchilarga qulay sharoit yaratadi.',
                ru: 'На территории школы — озеленённый двор, цветочные вазоны, сосны и безопасное ограждение вдоль улицы. Благоустроенная среда создаёт удобство для учеников.',
                en: 'The school grounds feature a landscaped yard, flower planters, pines and a safe fence along the street — a comfortable environment for students.',
              })}
            </p>
          </div>
        </Reveal>
        <Reveal className="order-1 lg:order-2">
          <div className="overflow-hidden rounded-xl border border-border shadow-sm">
            <SmartImage image={images.hovli} className="aspect-[16/10]" />
          </div>
        </Reveal>
      </section>
    </>
  )
}
