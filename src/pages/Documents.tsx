import { useTranslation } from 'react-i18next'
import { FaFilePdf, FaDownload, FaCircleInfo } from 'react-icons/fa6'
import { Seo } from '@/components/common/Seo'
import { PageHeader } from '@/components/common/PageHeader'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useLocalized } from '@/lib/useLocalized'
import type { Localized } from '@/data/school'

const docs: Localized[] = [
  { uz: 'Maktab ustavi', ru: 'Устав школы', en: 'School charter' },
  { uz: 'Ichki tartib-intizom qoidalari', ru: 'Правила внутреннего распорядка', en: 'Internal regulations' },
  { uz: 'O‘quvchi xulq-atvor kodeksi', ru: 'Кодекс поведения учащихся', en: 'Student code of conduct' },
  { uz: '1-sinfga qabul tartibi (nizom)', ru: 'Положение о приёме в 1 класс', en: 'Admission regulations (1st grade)' },
  { uz: 'Dars jadvali (joriy o‘quv yili)', ru: 'Расписание уроков (текущий год)', en: 'Lesson timetable (current year)' },
  { uz: 'Korrupsiyaga qarshi siyosat', ru: 'Антикоррупционная политика', en: 'Anti-corruption policy' },
]

export default function Documents() {
  const { t } = useTranslation()
  const tl = useLocalized()

  return (
    <>
      <Seo title={t('pages.documents.title')} description={t('pages.documents.lead')} path="/hujjatlar" />
      <PageHeader
        title={t('pages.documents.title')}
        lead={t('pages.documents.lead')}
        crumbs={[{ label: t('pages.documents.title') }]}
      />

      <section className="container-site py-14">
        <div className="mb-8 flex items-start gap-3 rounded-lg border border-gold-500/40 bg-gold-500/5 p-5">
          <FaCircleInfo className="mt-0.5 size-5 shrink-0 text-gold-600" />
          <p className="text-sm text-foreground/90">{t('pages.documents.note')}</p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {docs.map((doc, i) => (
            <li key={i}>
              <Card className="flex items-center justify-between gap-4 p-5">
                <div className="flex items-center gap-3">
                  <FaFilePdf className="size-7 text-red-600" />
                  <div>
                    <p className="font-medium">{tl(doc)}</p>
                    <Badge variant="muted" className="mt-1">
                      PDF · {t('common.placeholderNote')}
                    </Badge>
                  </div>
                </div>
                <button
                  type="button"
                  disabled
                  title={t('pages.documents.note')}
                  className="inline-flex items-center gap-2 rounded-md border border-border px-3 py-2 text-sm text-muted-foreground opacity-60"
                >
                  <FaDownload className="size-4" />
                  <span className="hidden sm:inline">{t('pages.documents.download')}</span>
                </button>
              </Card>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
