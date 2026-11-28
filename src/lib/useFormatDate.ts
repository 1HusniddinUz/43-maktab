import { useLang } from './useLocalized'

const LOCALES: Record<string, string> = { uz: 'uz-UZ', ru: 'ru-RU', en: 'en-GB' }

/** ISO sanani joriy tilga mos formatda qaytaradi. */
export function useFormatDate() {
  const lang = useLang()
  const locale = LOCALES[lang] ?? 'uz-UZ'
  return (iso: string, opts?: Intl.DateTimeFormatOptions) => {
    const d = new Date(iso)
    if (Number.isNaN(d.getTime())) return iso
    return d.toLocaleDateString(
      locale,
      opts ?? { day: 'numeric', month: 'long', year: 'numeric' },
    )
  }
}
