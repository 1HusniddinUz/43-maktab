import { useTranslation } from 'react-i18next'
import {
  FaLightbulb,
  FaPeopleGroup,
  FaShieldHalved,
  FaEnvelopeOpenText,
  FaPhone,
  FaTelegram,
} from 'react-icons/fa6'
import { Seo } from '@/components/common/Seo'
import { PageHeader } from '@/components/common/PageHeader'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { school, type Localized } from '@/data/school'
import { useLocalized } from '@/lib/useLocalized'

const tips: Localized[] = [
  {
    uz: 'Farzandingiz bilan har kuni maktab kuni haqida suhbatlashing.',
    ru: 'Каждый день разговаривайте с ребёнком о школьном дне.',
    en: 'Talk to your child about their school day every day.',
  },
  {
    uz: 'Uy vazifalari uchun tinch va yorug‘ joy ajrating.',
    ru: 'Выделите тихое и светлое место для домашних заданий.',
    en: 'Provide a quiet, well-lit place for homework.',
  },
  {
    uz: 'Kun tartibi va uyquga alohida e’tibor bering.',
    ru: 'Уделяйте внимание режиму дня и сну.',
    en: 'Pay attention to a daily routine and sleep.',
  },
  {
    uz: 'Maktab tadbirlarida faol ishtirok eting.',
    ru: 'Активно участвуйте в школьных мероприятиях.',
    en: 'Take an active part in school events.',
  },
]

const safety: Localized[] = [
  {
    uz: 'Bolaning maktabga kelib-ketish yo‘lini oldindan kelishib oling.',
    ru: 'Заранее обговорите маршрут ребёнка в школу и обратно.',
    en: 'Agree in advance on the child’s route to and from school.',
  },
  {
    uz: 'Favqulodda holatlarda aloqa raqamlarini bolaga o‘rgating.',
    ru: 'Научите ребёнка контактным номерам на случай ЧП.',
    en: 'Teach your child emergency contact numbers.',
  },
  {
    uz: 'Internet va ijtimoiy tarmoqlardan xavfsiz foydalanishni tushuntiring.',
    ru: 'Объясните безопасное использование интернета и соцсетей.',
    en: 'Explain safe use of the internet and social media.',
  },
]

export default function Parents() {
  const { t } = useTranslation()
  const tl = useLocalized()

  return (
    <>
      <Seo title={t('pages.parents.title')} description={t('pages.parents.lead')} path="/ota-onalarga" />
      <PageHeader
        title={t('pages.parents.title')}
        lead={t('pages.parents.lead')}
        crumbs={[{ label: t('pages.parents.title') }]}
      />

      <section className="container-site grid gap-6 py-14 lg:grid-cols-2">
        {/* Maslahatlar */}
        <Card>
          <CardContent className="p-6">
            <div className="mb-4 flex items-center gap-3">
              <FaLightbulb className="size-6 text-gold-600" />
              <h2 className="font-serif text-lg font-semibold">
                {t('pages.parents.tipsTitle')}
              </h2>
            </div>
            <ul className="space-y-3">
              {tips.map((tip, i) => (
                <li key={i} className="flex gap-3 text-foreground/90">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold-500" />
                  {tl(tip)}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Qo'mita */}
        <Card>
          <CardContent className="p-6">
            <div className="mb-4 flex items-center gap-3">
              <FaPeopleGroup className="size-6 text-gold-600" />
              <h2 className="font-serif text-lg font-semibold">
                {t('pages.parents.committeeTitle')}
              </h2>
            </div>
            <p className="text-muted-foreground">
              {tl({
                uz: 'Ota-onalar qo‘mitasi maktab bilan oila o‘rtasidagi hamkorlikni mustahkamlaydi, tadbirlarni tashkil etishda yordam beradi. Qo‘mitaga a’zo bo‘lish uchun sinf rahbaringizga murojaat qiling.',
                ru: 'Родительский комитет укрепляет сотрудничество школы и семьи, помогает в организации мероприятий. Для вступления обратитесь к классному руководителю.',
                en: 'The parents’ committee strengthens cooperation between school and family and helps organise events. To join, contact your class teacher.',
              })}
            </p>
          </CardContent>
        </Card>

        {/* Xavfsizlik */}
        <Card>
          <CardContent className="p-6">
            <div className="mb-4 flex items-center gap-3">
              <FaShieldHalved className="size-6 text-gold-600" />
              <h2 className="font-serif text-lg font-semibold">
                {t('pages.parents.safetyTitle')}
              </h2>
            </div>
            <ul className="space-y-3">
              {safety.map((s, i) => (
                <li key={i} className="flex gap-3 text-foreground/90">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold-500" />
                  {tl(s)}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Murojaat */}
        <Card>
          <CardContent className="p-6">
            <div className="mb-4 flex items-center gap-3">
              <FaEnvelopeOpenText className="size-6 text-gold-600" />
              <h2 className="font-serif text-lg font-semibold">
                {t('pages.parents.appealTitle')}
              </h2>
            </div>
            <p className="mb-4 text-muted-foreground">
              {tl({
                uz: 'Har qanday savol yoki taklif bo‘yicha maktab ma’muriyatiga quyidagi aloqa vositalari orqali murojaat qilishingiz mumkin:',
                ru: 'По любым вопросам и предложениям вы можете обратиться к администрации школы:',
                en: 'For any questions or suggestions, you can contact the school administration via:',
              })}
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="outline" size="sm">
                <a href={school.phoneHref}>
                  <FaPhone /> {school.phone}
                </a>
              </Button>
              <Button asChild variant="outline" size="sm">
                <a href={school.telegram} target="_blank" rel="noreferrer noopener">
                  <FaTelegram /> {school.telegramLabel}
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </>
  )
}
