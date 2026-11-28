import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

import uz from '@/locales/uz/translation.json'
import ru from '@/locales/ru/translation.json'
import en from '@/locales/en/translation.json'

export const SUPPORTED_LANGS = ['uz', 'ru', 'en'] as const
export type AppLang = (typeof SUPPORTED_LANGS)[number]

export const langLabels: Record<AppLang, { native: string; short: string }> = {
  uz: { native: 'O‘zbekcha', short: 'UZ' },
  ru: { native: 'Русский', short: 'RU' },
  en: { native: 'English', short: 'EN' },
}

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      uz: { translation: uz },
      ru: { translation: ru },
      en: { translation: en },
    },
    fallbackLng: 'uz',
    supportedLngs: SUPPORTED_LANGS as unknown as string[],
    interpolation: { escapeValue: false },
    detection: {
      order: ['localStorage', 'navigator'],
      lookupLocalStorage: 'maktab43-lang',
      caches: ['localStorage'],
    },
  })

export default i18n
