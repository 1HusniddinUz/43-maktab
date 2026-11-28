import { Listbox, ListboxButton, ListboxOptions, ListboxOption } from '@headlessui/react'
import { FaCheck, FaChevronDown, FaGlobe } from 'react-icons/fa6'
import { useTranslation } from 'react-i18next'
import { SUPPORTED_LANGS, langLabels, type AppLang } from '@/lib/i18n'
import { useLang } from '@/lib/useLocalized'
import { cn } from '@/lib/utils'

export function LanguageSwitch({ dark = false }: { dark?: boolean }) {
  const { i18n } = useTranslation()
  const current = useLang()

  const change = (l: AppLang) => {
    void i18n.changeLanguage(l)
  }

  return (
    <Listbox value={current} onChange={change}>
      <div className="relative">
        <ListboxButton
          className={cn(
            'inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400',
            dark
              ? 'text-navy-100 hover:text-gold-300'
              : 'text-foreground hover:text-gold-700',
          )}
          aria-label="Til / Language"
        >
          <FaGlobe className="size-4" />
          <span>{langLabels[current].short}</span>
          <FaChevronDown className="size-3 opacity-70" />
        </ListboxButton>
        <ListboxOptions
          anchor="bottom end"
          className="z-50 mt-2 w-40 rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-lg focus:outline-none"
        >
          {SUPPORTED_LANGS.map((l) => (
            <ListboxOption
              key={l}
              value={l}
              className="flex cursor-pointer items-center justify-between rounded-sm px-3 py-2 text-sm data-[focus]:bg-secondary"
            >
              <span>{langLabels[l].native}</span>
              {l === current && <FaCheck className="size-3.5 text-gold-600" />}
            </ListboxOption>
          ))}
        </ListboxOptions>
      </div>
    </Listbox>
  )
}
