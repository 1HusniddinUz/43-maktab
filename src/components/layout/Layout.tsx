import * as React from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import Lenis from 'lenis'
import { Header } from './Header'
import { Footer } from './Footer'
import { AccessibilityPanel } from './AccessibilityPanel'

/** Lenis silliq scroll + route o'zgarganda tepaga qaytish. */
function SmoothScroll() {
  const lenisRef = React.useRef<Lenis | null>(null)
  const { pathname } = useLocation()

  React.useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true })
    lenisRef.current = lenis
    let raf = 0
    const loop = (time: number) => {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  React.useEffect(() => {
    if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
  }, [pathname])

  return null
}

/** Fonda sekin oqayotgan dekorativ blob'lar (flow effekti). */
function Blobs() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-32 top-10 size-[28rem] rounded-full bg-sage-300/30 blur-3xl animate-float" />
      <div
        className="absolute -right-24 top-1/3 size-[24rem] rounded-full bg-gold-300/20 blur-3xl animate-float"
        style={{ animationDelay: '-6s' }}
      />
      <div
        className="absolute bottom-0 left-1/3 size-[22rem] rounded-full bg-sage-400/20 blur-3xl animate-float"
        style={{ animationDelay: '-11s' }}
      />
    </div>
  )
}

function PageFallback() {
  const { t } = useTranslation()
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="flex flex-col items-center gap-3 text-muted-foreground">
        <span className="size-8 animate-spin rounded-full border-2 border-accent border-t-transparent" />
        <span className="text-sm">{t('common.loading')}</span>
      </div>
    </div>
  )
}

export function Layout() {
  const { t } = useTranslation()
  const { pathname } = useLocation()

  return (
    <div className="relative flex min-h-svh flex-col">
      <Blobs />
      <a href="#main" className="skip-link">
        {t('a11y.skip')}
      </a>
      <Header />
      <main id="main" className="flex-1">
        <React.Suspense fallback={<PageFallback />}>
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <Outlet />
          </motion.div>
        </React.Suspense>
      </main>
      <Footer />
      <AccessibilityPanel />
      <SmoothScroll />
    </div>
  )
}
