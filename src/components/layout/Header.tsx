import * as React from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  FaPhone,
  FaTelegram,
  FaBars,
  FaMoon,
  FaSun,
  FaLocationDot,
} from 'react-icons/fa6'
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
} from '@/components/ui/navigation-menu'
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Logo } from '@/components/common/Logo'
import { LanguageSwitch } from './LanguageSwitch'
import { navGroups, HOME } from '@/lib/nav'
import { school } from '@/data/school'
import { useTheme } from '@/lib/theme'
import { cn } from '@/lib/utils'

function ThemeToggle({ dark = false }: { dark?: boolean }) {
  const { mode, toggle } = useTheme()
  const { t } = useTranslation()
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t('a11y.theme')}
      className={cn(
        'inline-flex size-8 items-center justify-center rounded-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400',
        dark ? 'text-navy-100 hover:text-gold-300' : 'text-foreground hover:text-gold-700',
      )}
    >
      {mode === 'dark' ? <FaSun className="size-4" /> : <FaMoon className="size-4" />}
    </button>
  )
}

export function Header() {
  const { t } = useTranslation()
  const [scrolled, setScrolled] = React.useState(false)
  const [open, setOpen] = React.useState(false)
  const location = useLocation()

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  React.useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  return (
    <header className="sticky top-0 z-50">
      <div aria-hidden className="h-1 flag-stripe" />

      {/* Yuqori tasma */}
      <div className="hidden bg-navy-900 text-navy-100 md:block">
        <div className="container-site flex h-9 items-center justify-between text-xs">
          <div className="flex items-center gap-5">
            <a href={school.phoneHref} className="inline-flex items-center gap-1.5 hover:text-gold-300">
              <FaPhone className="size-3" /> {school.phone}
            </a>
            <a
              href={school.telegram}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 hover:text-gold-300"
            >
              <FaTelegram className="size-3.5" /> {school.telegramLabel}
            </a>
            <a
              href={school.map}
              target="_blank"
              rel="noreferrer noopener"
              className="hidden items-center gap-1.5 hover:text-gold-300 lg:inline-flex"
            >
              <FaLocationDot className="size-3" /> Buxoro
            </a>
          </div>
          <div className="flex items-center gap-1">
            <ThemeToggle dark />
            <LanguageSwitch dark />
          </div>
        </div>
      </div>

      {/* Asosiy navbar */}
      <div
        className={cn(
          'border-b transition-all duration-300',
          scrolled
            ? 'glass border-white/40 shadow-[0_8px_32px_-12px_rgb(46_58_40_/_0.18)]'
            : 'border-border bg-background/80 backdrop-blur-sm',
        )}
      >
        <div className="container-site flex items-center justify-between gap-4 py-2.5">
          <Link to="/" className="flex items-center gap-3">
            <Logo size={scrolled ? 40 : 46} className="transition-all" />
            <span className="flex flex-col leading-tight">
              <span className="font-serif text-xl font-bold text-navy-800 dark:text-sage-200">
                {school.shortName}
              </span>
              <span className="text-[11px] text-muted-foreground">
                {t('site.tagline')}
              </span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:block">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavLink
                    to={HOME.to}
                    className={({ isActive }) =>
                      cn(
                        'inline-flex h-10 items-center rounded-md px-3 text-sm font-medium transition-colors hover:text-gold-700',
                        isActive && 'text-gold-700',
                      )
                    }
                  >
                    {t('nav.home')}
                  </NavLink>
                </NavigationMenuItem>

                {navGroups.map((group, gi) => {
                  const alignRight = gi >= navGroups.length - 2
                  return (
                    <NavigationMenuItem key={group.key}>
                      <NavigationMenuTrigger className="text-foreground hover:text-gold-700 data-[state=open]:text-gold-700">
                        {t(`nav.groups.${group.key}`)}
                      </NavigationMenuTrigger>
                      <NavigationMenuContent className={cn(alignRight && 'left-auto right-0')}>
                        <ul className="glass grid w-60 gap-1 rounded-xl border border-white/40 p-2 shadow-lg">
                          {group.links.map((link) => (
                            <li key={link.to}>
                              <NavLink
                                to={link.to}
                                className={({ isActive }) =>
                                  cn(
                                    'block rounded-lg px-3 py-2 text-sm transition-colors hover:bg-accent/10 hover:text-gold-700',
                                    isActive && 'bg-accent/10 text-gold-700 font-semibold',
                                  )
                                }
                              >
                                {t(`nav.${link.key}`)}
                              </NavLink>
                            </li>
                          ))}
                        </ul>
                      </NavigationMenuContent>
                    </NavigationMenuItem>
                  )
                })}
              </NavigationMenuList>
            </NavigationMenu>
          </nav>

          <div className="flex items-center gap-1">
            <Button asChild variant="gold" size="sm" className="hidden md:inline-flex">
              <a href={school.phoneHref}>
                <FaPhone /> {t('common.call')}
              </a>
            </Button>

            {/* Mobile menu */}
            <div className="lg:hidden">
              <Sheet open={open} onOpenChange={setOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" aria-label={t('nav.menu')}>
                    <FaBars className="size-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="overflow-y-auto">
                  <SheetHeader>
                    <SheetTitle className="flex items-center gap-2">
                      <Logo size={32} /> {school.shortName}
                    </SheetTitle>
                  </SheetHeader>
                  <nav className="mt-2 flex flex-col gap-4">
                    <SheetClose asChild>
                      <NavLink
                        to={HOME.to}
                        className={({ isActive }) =>
                          cn(
                            'rounded-lg px-3 py-2 text-sm font-medium hover:bg-secondary',
                            isActive && 'bg-accent/10 text-gold-700',
                          )
                        }
                      >
                        {t('nav.home')}
                      </NavLink>
                    </SheetClose>
                    {navGroups.map((group) => (
                      <div key={group.key}>
                        <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                          {t(`nav.groups.${group.key}`)}
                        </p>
                        <div className="flex flex-col">
                          {group.links.map((link) => (
                            <SheetClose asChild key={link.to}>
                              <NavLink
                                to={link.to}
                                className={({ isActive }) =>
                                  cn(
                                    'rounded-lg px-3 py-2 text-sm hover:bg-secondary',
                                    isActive && 'bg-accent/10 text-gold-700 font-medium',
                                  )
                                }
                              >
                                {t(`nav.${link.key}`)}
                              </NavLink>
                            </SheetClose>
                          ))}
                        </div>
                      </div>
                    ))}
                    <div className="mt-2 flex items-center justify-between border-t border-border pt-4">
                      <LanguageSwitch />
                      <ThemeToggle />
                    </div>
                  </nav>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
