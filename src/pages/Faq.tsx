import { useTranslation } from 'react-i18next'
import { FaCircleQuestion } from 'react-icons/fa6'
import { Seo } from '@/components/common/Seo'
import { PageHeader } from '@/components/common/PageHeader'
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion'
import { faq } from '@/data/faq'
import { useLocalized } from '@/lib/useLocalized'

export default function Faq() {
  const { t } = useTranslation()
  const tl = useLocalized()

  return (
    <>
      <Seo title={t('pages.faq.title')} description={t('pages.faq.lead')} path="/savollar" />
      <PageHeader
        title={t('pages.faq.title')}
        lead={t('pages.faq.lead')}
        crumbs={[{ label: t('pages.faq.title') }]}
      />

      <section className="container-site max-w-3xl py-14">
        <div className="mb-6 flex items-center gap-3 text-gold-700">
          <FaCircleQuestion className="size-6" />
          <span className="text-sm font-medium uppercase tracking-wide">
            {t('pages.faq.lead')}
          </span>
        </div>
        <Accordion type="single" collapsible className="w-full">
          {faq.map((item, i) => (
            <AccordionItem key={i} value={`q-${i}`}>
              <AccordionTrigger>{tl(item.question)}</AccordionTrigger>
              <AccordionContent>{tl(item.answer)}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </>
  )
}
