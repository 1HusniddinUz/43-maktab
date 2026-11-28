import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FaPhone, FaTelegram, FaLocationDot, FaArrowUpRightFromSquare } from 'react-icons/fa6'
import { Logo } from '@/components/common/Logo'
import { navGroups } from '@/lib/nav'
import { school } from '@/data/school'
import { useLocalized } from '@/lib/useLocalized'

export function Footer() {
  const { t } = useTranslation()
  const tl = useLocalized()
  const year = new Date().getFullYear()

  return (
    <footer className="mt-auto border-t-4 border-gold-500 bg-navy-900 text-navy-100">
      <div className="container-site grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-4">
        {/* Maktab haqida */}
        <div>
          <div className="mb-4 flex items-center gap-3">
            <Logo size={44} />
            <div>
              <p className="font-serif text-lg font-bold text-white">{school.shortName}</p>
              <p className="text-xs text-navy-200">{tl(school.region)}</p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-navy-200">{t('footer.aboutText')}</p>
        </div>

        {/* Tezkor havolalar */}
        <div>
          <h3 className="mb-4 font-serif text-base font-semibold text-gold-200">
            {t('footer.linksTitle')}
          </h3>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {navGroups.flatMap((g) => g.links).map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-navy-200 transition-colors hover:text-gold-300">
                  {t(`nav.${link.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Aloqa */}
        <div>
          <h3 className="mb-4 font-serif text-base font-semibold text-gold-200">
            {t('footer.contactTitle')}
          </h3>
          <ul className="space-y-3 text-sm">
            <li>
              <a href={school.phoneHref} className="flex items-center gap-2 hover:text-gold-300">
                <FaPhone className="size-4 text-gold-400" /> {school.phone}
              </a>
            </li>
            <li>
              <a
                href={school.telegram}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-center gap-2 hover:text-gold-300"
              >
                <FaTelegram className="size-4 text-gold-400" /> {school.telegramLabel}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <FaLocationDot className="mt-0.5 size-4 text-gold-400" />
              <span className="text-navy-200">{tl(school.region)}</span>
            </li>
          </ul>
        </div>

        {/* Xarita */}
        <div>
          <h3 className="mb-4 font-serif text-base font-semibold text-gold-200">
            {t('footer.mapTitle')}
          </h3>
          <a
            href={school.map}
            target="_blank"
            rel="noreferrer noopener"
            className="group block overflow-hidden rounded-lg border border-navy-700 bg-navy-800 p-4 transition-colors hover:border-gold-500"
          >
            <div className="flex items-center gap-2 text-sm font-medium text-white">
              <FaLocationDot className="size-4 text-gold-400" />
              {t('common.viewOnMap')}
              <FaArrowUpRightFromSquare className="size-3 opacity-70 transition-transform group-hover:translate-x-0.5" />
            </div>
            <p className="mt-1 text-xs text-navy-300">Yandex Maps</p>
          </a>
        </div>
      </div>

      <div className="border-t border-navy-700">
        <div className="container-site flex flex-col items-center justify-between gap-2 py-5 text-xs text-navy-300 md:flex-row">
          <p>
            © {school.founded}–{year} {t('site.fullName')}. {t('footer.rights')}
          </p>
          <p className="flex items-center gap-1.5">
            <span className="inline-block size-2 flag-stripe rounded-full" />
            {t('footer.madeNote')}
          </p>
        </div>
      </div>
    </footer>
  )
}
