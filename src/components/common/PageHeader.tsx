import { useTranslation } from 'react-i18next'
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { GoldDivider } from './GoldDivider'

export interface Crumb {
  label: string
  to?: string
}

export function PageHeader({
  title,
  lead,
  crumbs = [],
}: {
  title: string
  lead?: string
  crumbs?: Crumb[]
}) {
  const { t } = useTranslation()
  return (
    <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-navy-800 to-navy-900 text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, #c9a227 0, transparent 40%), radial-gradient(circle at 80% 0, #c9a227 0, transparent 35%)',
        }}
      />
      <div className="container-site relative py-10 md:py-14">
        <Breadcrumb className="mb-5 text-navy-100">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink to="/" className="text-navy-100 hover:text-gold-300">
                {t('nav.home')}
              </BreadcrumbLink>
            </BreadcrumbItem>
            {crumbs.map((c, i) => (
              <BreadcrumbItem key={i}>
                <BreadcrumbSeparator />
                {c.to && i < crumbs.length - 1 ? (
                  <BreadcrumbLink to={c.to} className="text-navy-100 hover:text-gold-300">
                    {c.label}
                  </BreadcrumbLink>
                ) : (
                  <BreadcrumbPage className="text-gold-200">{c.label}</BreadcrumbPage>
                )}
              </BreadcrumbItem>
            ))}
          </BreadcrumbList>
        </Breadcrumb>

        <h1 className="text-3xl font-semibold tracking-tight text-white md:text-5xl">
          {title}
        </h1>
        <GoldDivider />
        {lead && <p className="max-w-2xl text-navy-100 md:text-lg">{lead}</p>}
      </div>
    </section>
  )
}
