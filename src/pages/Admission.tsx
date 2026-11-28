import { useTranslation } from 'react-i18next'
import { FaFileLines, FaCircleInfo, FaRegCircleCheck } from 'react-icons/fa6'
import { Seo } from '@/components/common/Seo'
import { PageHeader } from '@/components/common/PageHeader'
import { SectionTitle } from '@/components/common/SectionTitle'
import { Card, CardContent } from '@/components/ui/card'
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion'
import { faq } from '@/data/faq'
import { useLocalized } from '@/lib/useLocalized'

export default function Admission() {
  const { t } = useTranslation()
  const tl = useLocalized()
  const steps = t('pages.admission.steps', { returnObjects: true }) as string[]
  const docs = t('pages.admission.docs', { returnObjects: true }) as string[]

  return (
    <>
      <Seo title={t('pages.admission.title')} description={t('pages.admission.lead')} path="/qabul" />
      <PageHeader
        title={t('pages.admission.title')}
        lead={t('pages.admission.lead')}
        crumbs={[{ label: t('pages.admission.title') }]}
      />

      <section className="container-site py-14">
        {/* Gov note */}
        <div className="mb-10 flex items-start gap-3 rounded-lg border border-gold-500/40 bg-gold-500/5 p-5">
          <FaCircleInfo className="mt-0.5 size-5 shrink-0 text-gold-600" />
          <p className="text-sm text-foreground/90">{t('pages.admission.govNote')}</p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Steps */}
          <div>
            <SectionTitle title={t('pages.admission.stepsTitle')} align="left" />
            <ol className="space-y-5">
              {steps.map((step, i) => (
                <li key={i} className="flex gap-4">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-navy-800 font-semibold text-gold-200">
                    {i + 1}
                  </span>
                  <p className="pt-1.5 text-foreground/90">{step}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* Docs */}
          <div>
            <SectionTitle title={t('pages.admission.docsTitle')} align="left" />
            <Card>
              <CardContent className="p-6">
                <ul className="space-y-3">
                  {docs.map((doc, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <FaRegCircleCheck className="mt-0.5 size-5 shrink-0 text-gold-600" />
                      <span className="text-foreground/90">{doc}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 flex items-center gap-2 text-xs text-muted-foreground">
                  <FaFileLines className="size-4" /> forma 063 — tibbiy ma’lumotnoma
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-16 mx-auto max-w-3xl">
          <SectionTitle title={t('pages.admission.faqTitle')} />
          <Accordion type="single" collapsible className="w-full">
            {faq.slice(0, 4).map((item, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger>{tl(item.question)}</AccordionTrigger>
                <AccordionContent>{tl(item.answer)}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  )
}
