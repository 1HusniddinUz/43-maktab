import { useTranslation } from 'react-i18next'
import { FaPhone, FaTelegram, FaRegClock, FaUserTie } from 'react-icons/fa6'
import { Seo } from '@/components/common/Seo'
import { PageHeader } from '@/components/common/PageHeader'
import { Reveal } from '@/components/common/Reveal'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { school } from '@/data/school'
import { useLocalized } from '@/lib/useLocalized'
import type { Localized } from '@/data/school'

function initials(name: string) {
  return name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
}

function PersonCard({
  name,
  role,
  delay,
}: {
  name: string
  role: Localized
  delay: number
}) {
  const { t } = useTranslation()
  const tl = useLocalized()
  return (
    <Reveal delay={delay}>
      <Card className="h-full overflow-hidden">
        <div className="flex items-center gap-5 bg-gradient-to-br from-navy-800 to-navy-900 p-6 text-white">
          <div className="flex size-20 shrink-0 items-center justify-center rounded-full border-2 border-gold-500 font-serif text-2xl font-bold text-gold-200">
            {initials(name)}
          </div>
          <div>
            <h2 className="font-serif text-xl font-semibold text-white">{name}</h2>
            <Badge className="mt-1 bg-gold-600 text-white">
              {tl(role)}
            </Badge>
          </div>
        </div>
        <CardContent className="space-y-3 p-6">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <FaRegClock className="size-4 text-gold-600" />
            <span className="font-medium text-foreground">{t('pages.leadership.reception')}:</span>
            {t('pages.leadership.receptionValue')}
          </div>
          <Separator />
          <div className="flex flex-wrap gap-3">
            <Button asChild size="sm" variant="outline">
              <a href={school.phoneHref}>
                <FaPhone /> {school.phone}
              </a>
            </Button>
            <Button asChild size="sm" variant="outline">
              <a href={school.telegram} target="_blank" rel="noreferrer noopener">
                <FaTelegram /> Telegram
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </Reveal>
  )
}

export default function Leadership() {
  const { t } = useTranslation()
  return (
    <>
      <Seo title={t('pages.leadership.title')} description={t('pages.leadership.lead')} path="/rahbariyat" />
      <PageHeader
        title={t('pages.leadership.title')}
        lead={t('pages.leadership.lead')}
        crumbs={[{ label: t('pages.leadership.title') }]}
      />

      <section className="container-site py-14">
        <div className="mb-8 flex items-center gap-2 text-gold-700">
          <FaUserTie className="size-5" />
          <span className="text-sm font-medium uppercase tracking-wide">
            {t('footer.madeNote')}
          </span>
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          <PersonCard name={school.director.name} role={school.director.role} delay={0} />
          <PersonCard name={school.admin.name} role={school.admin.role} delay={0.1} />
        </div>

        <p className="mt-8 rounded-lg border border-dashed border-gold-500/50 bg-gold-500/5 p-4 text-sm text-muted-foreground">
          * {t('common.placeholderNote')}: {t('pages.leadership.receptionValue')}
        </p>
      </section>
    </>
  )
}
