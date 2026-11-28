import { useTranslation } from 'react-i18next'
import type { Lang, Localized } from '@/data/school'

const LANGS: Lang[] = ['uz', 'ru', 'en']

/** Joriy tilni AppLang sifatida qaytaradi. */
export function useLang(): Lang {
  const { i18n } = useTranslation()
  const l = i18n.resolvedLanguage || i18n.language || 'uz'
  return (LANGS.includes(l as Lang) ? l : 'uz') as Lang
}

/** Localized obyektidan joriy tildagi matnni oluvchi funksiya. */
export function useLocalized(): (value: Localized) => string {
  const lang = useLang()
  return (value: Localized) => value[lang] ?? value.uz
}
