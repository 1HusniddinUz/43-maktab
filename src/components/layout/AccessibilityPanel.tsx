import * as React from 'react'
import { useTranslation } from 'react-i18next'
import {
  FaUniversalAccess,
  FaXmark,
  FaMoon,
  FaArrowRotateLeft,
  FaCircleHalfStroke,
} from 'react-icons/fa6'
import { useTheme } from '@/lib/theme'
import { cn } from '@/lib/utils'

type FontSize = 'normal' | 'lg' | 'xl'

const FONT_KEY = 'maktab43-a11y-font'
const CONTRAST_KEY = 'maktab43-a11y-contrast'
const GRAY_KEY = 'maktab43-a11y-gray'

function read(key: string) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}
function write(key: string, val: string | null) {
  try {
    if (val === null) localStorage.removeItem(key)
    else localStorage.setItem(key, val)
  } catch {
    /* ignore */
  }
}

export function AccessibilityPanel() {
  const { t } = useTranslation()
  const { mode, toggle } = useTheme()
  const [open, setOpen] = React.useState(false)
  const [font, setFont] = React.useState<FontSize>('normal')
  const [contrast, setContrast] = React.useState(false)
  const [gray, setGray] = React.useState(false)

  // Dastlabki qiymatlarni o'qish va qo'llash
  React.useEffect(() => {
    const f = (read(FONT_KEY) as FontSize) || 'normal'
    const c = read(CONTRAST_KEY) === 'true'
    const g = read(GRAY_KEY) === 'true'
    setFont(f)
    setContrast(c)
    setGray(g)
  }, [])

  React.useEffect(() => {
    const root = document.documentElement
    if (font === 'normal') root.removeAttribute('data-a11y-font')
    else root.setAttribute('data-a11y-font', font)
    write(FONT_KEY, font === 'normal' ? null : font)
  }, [font])

  React.useEffect(() => {
    document.documentElement.setAttribute('data-a11y-contrast', contrast ? 'high' : 'normal')
    write(CONTRAST_KEY, contrast ? 'true' : null)
  }, [contrast])

  React.useEffect(() => {
    document.documentElement.setAttribute('data-a11y-grayscale', gray ? 'true' : 'false')
    write(GRAY_KEY, gray ? 'true' : null)
  }, [gray])

  const reset = () => {
    setFont('normal')
    setContrast(false)
    setGray(false)
  }

  const fontOptions: { key: FontSize; label: string; cls: string }[] = [
    { key: 'normal', label: 'A', cls: 'text-sm' },
    { key: 'lg', label: 'A', cls: 'text-base' },
    { key: 'xl', label: 'A', cls: 'text-xl' },
  ]

  return (
    <div className="fixed bottom-4 left-4 z-50 print:hidden">
      {open && (
        <div
          role="dialog"
          aria-label={t('a11y.title')}
          className="glass mb-3 w-72 rounded-2xl border border-white/40 p-4 text-card-foreground shadow-xl"
        >
          <div className="mb-3 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-sm font-semibold">
              <FaUniversalAccess className="size-4 text-gold-600" /> {t('a11y.title')}
            </h2>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t('a11y.title')}
              className="rounded p-1 hover:bg-secondary"
            >
              <FaXmark className="size-4" />
            </button>
          </div>

          {/* Shrift */}
          <div className="mb-4">
            <p className="mb-1.5 text-xs font-medium text-muted-foreground">
              {t('a11y.fontSize')}
            </p>
            <div className="flex gap-2">
              {fontOptions.map((o) => (
                <button
                  key={o.key}
                  type="button"
                  onClick={() => setFont(o.key)}
                  aria-pressed={font === o.key}
                  className={cn(
                    'flex h-9 flex-1 items-center justify-center rounded-md border font-semibold transition-colors',
                    o.cls,
                    font === o.key
                      ? 'border-gold-500 bg-gold-500/15 text-gold-700'
                      : 'border-border hover:bg-secondary',
                  )}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <ToggleRow
              icon={<FaCircleHalfStroke className="size-4" />}
              label={t('a11y.contrast')}
              active={contrast}
              onClick={() => setContrast((v) => !v)}
            />
            <ToggleRow
              icon={<span className="text-xs font-bold">GR</span>}
              label={t('a11y.grayscale')}
              active={gray}
              onClick={() => setGray((v) => !v)}
            />
            <ToggleRow
              icon={<FaMoon className="size-4" />}
              label={t('a11y.theme')}
              active={mode === 'dark'}
              onClick={toggle}
            />
          </div>

          <button
            type="button"
            onClick={reset}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-md border border-border py-2 text-sm hover:bg-secondary"
          >
            <FaArrowRotateLeft className="size-3.5" /> {t('a11y.reset')}
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={t('a11y.open')}
        className="flex size-12 items-center justify-center rounded-full bg-navy-800 text-white shadow-lg ring-2 ring-gold-500 transition-transform hover:scale-105 focus:outline-none focus-visible:ring-4"
      >
        <FaUniversalAccess className="size-6" />
      </button>
    </div>
  )
}

function ToggleRow({
  icon,
  label,
  active,
  onClick,
}: {
  icon: React.ReactNode
  label: string
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className="flex w-full items-center justify-between rounded-md border border-border px-3 py-2 text-sm hover:bg-secondary"
    >
      <span className="flex items-center gap-2">
        <span className="flex size-6 items-center justify-center text-gold-600">{icon}</span>
        {label}
      </span>
      <span
        className={cn(
          'relative h-5 w-9 rounded-full transition-colors',
          active ? 'bg-gold-500' : 'bg-muted',
        )}
      >
        <span
          className={cn(
            'absolute top-0.5 size-4 rounded-full bg-white transition-transform',
            active ? 'translate-x-4' : 'translate-x-0.5',
          )}
        />
      </span>
    </button>
  )
}
