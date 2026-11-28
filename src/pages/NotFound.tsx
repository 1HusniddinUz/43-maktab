import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FaHouse } from 'react-icons/fa6'
import { Seo } from '@/components/common/Seo'
import { Button } from '@/components/ui/button'
import { Logo } from '@/components/common/Logo'

export default function NotFound() {
  const { t } = useTranslation()
  return (
    <>
      <Seo title={t('pages.notFound.title')} />
      <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-gradient-to-b from-navy-800 to-navy-900 text-white">
        <div aria-hidden className="absolute inset-x-0 top-0 h-1 flag-stripe" />
        <div className="container-site flex flex-col items-center py-20 text-center">
          <Logo size={64} className="mb-6" />
          <p className="font-serif text-7xl font-bold text-gold-400 md:text-9xl">
            {t('pages.notFound.code')}
          </p>
          <div className="gold-divider my-5">
            <span className="inline-block size-1.5 rotate-45 bg-gold-400" />
          </div>
          <h1 className="mb-3 font-serif text-2xl font-semibold text-white md:text-3xl">
            {t('pages.notFound.title')}
          </h1>
          <p className="mb-8 max-w-md text-navy-100">{t('pages.notFound.text')}</p>
          <Button asChild variant="gold" size="lg">
            <Link to="/">
              <FaHouse /> {t('pages.notFound.cta')}
            </Link>
          </Button>
        </div>
      </section>
    </>
  )
}
