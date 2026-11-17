import { AnimatePresence, m } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { useLang, type Lang } from '../../i18n/LanguageProvider'
import { ui } from '../../i18n/strings'
import { EASE } from '../ui/Reveal'
import { Monogram } from '../ui/Monogram'

export const NAV = [
  { id: 'projekty', label: ui.nav.projects },
  { id: 'co-staviam', label: ui.nav.building },
  { id: 'o-mne', label: ui.nav.about },
  { id: 'kontakt', label: ui.nav.contact },
] as const

function useActiveSection() {
  const [active, setActive] = useState<string | null>(null)
  useEffect(() => {
    const visible = new Map<string, number>()
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0)
        let best: string | null = null
        let bestRatio = 0
        for (const [id, ratio] of visible) {
          if (ratio > bestRatio) {
            best = id
            bestRatio = ratio
          }
        }
        setActive(best)
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.01, 0.5, 1] },
    )
    for (const { id } of NAV) {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    }
    return () => io.disconnect()
  }, [])
  return active
}

function LangSwitch({ onDark = false }: { onDark?: boolean }) {
  const { lang, setLang, t } = useLang()
  return (
    <div role="group" aria-label={t(ui.nav.language)} className="relative flex rounded-full p-1 ring-1 ring-inset ring-forest/15">
      {(['sk', 'en'] as Lang[]).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          lang={l}
          aria-label={l === 'sk' ? 'Slovenčina' : 'English'}
          className={`relative z-10 grid min-h-9 min-w-11 place-items-center rounded-full px-2 font-display text-[0.85rem] font-semibold uppercase transition-colors duration-300 ${
            lang === l ? 'text-paper' : onDark ? 'text-forest' : 'text-forest/70 hover:text-forest'
          }`}
        >
          {lang === l && (
            <m.span
              layoutId="lang-pill"
              className="absolute inset-0 -z-10 rounded-full bg-forest"
              transition={{ type: 'spring', stiffness: 420, damping: 34 }}
            />
          )}
          {l}
        </button>
      ))}
    </div>
  )
}

export function Header({ hidden }: { hidden: boolean }) {
  const { t } = useLang()
  const active = useActiveSection()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
    }
    const onResize = () => window.innerWidth >= 1024 && setMenuOpen(false)
    // obsah pod menu nie je dosiahnuteľný klávesnicou ani čítačkou
    const behind = ['obsah', 'pata', 'skip-link'].map((id) => document.getElementById(id))
    behind.forEach((el) => el?.setAttribute('inert', ''))
    document.documentElement.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.documentElement.style.overflow = ''
      behind.forEach((el) => el?.removeAttribute('inert'))
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [menuOpen])

  return (
    <m.header
      initial={false}
      animate={{ y: hidden ? -90 : 0, opacity: hidden ? 0 : 1 }}
      transition={{ duration: 0.6, ease: EASE }}
      className="fixed inset-x-0 top-0 z-[var(--z-header)]"
    >
      <div
        className={`absolute inset-0 -z-10 border-b transition-[opacity,border-color] duration-500 ${
          scrolled || menuOpen ? 'border-forest/10 bg-paper/85 opacity-100 backdrop-blur-md' : 'border-transparent opacity-0'
        }`}
        aria-hidden="true"
      />
      <div className="wrap flex h-[var(--header-h)] items-center justify-between gap-4">
        <a href="#top" className="group -m-2 flex min-h-11 items-center gap-3 rounded-lg p-2">
          <Monogram className="size-9 text-[1rem] transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:rotate-[-6deg] group-hover:scale-105" />
          <span className="sr-only font-display text-[1.02rem] font-semibold tracking-[-0.01em] sm:not-sr-only">Dominik Škorvánek</span>
        </a>

        <nav aria-label={t(ui.nav.main)} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? 'true' : undefined}
                  className={`relative flex min-h-11 items-center rounded-full px-4 font-display text-[0.98rem] font-medium transition-colors duration-300 ${
                    active === item.id ? 'text-forest' : 'text-forest/70 hover:text-forest'
                  }`}
                >
                  {active === item.id && (
                    <m.span
                      layoutId="nav-active"
                      className="absolute inset-x-3 bottom-1.5 h-[2px] rounded-full bg-oak"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  {t(item.label)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden sm:block">
            <LangSwitch />
          </div>
          <a
            href="#kontakt"
            className="hidden min-h-11 items-center rounded-full bg-forest px-5 font-display text-[0.95rem] font-semibold text-paper transition-[transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-forest-2 active:scale-95 lg:inline-flex"
          >
            {t(ui.nav.cta)}
          </a>
          <button
            ref={menuButton}
            type="button"
            className="relative grid size-11 place-items-center rounded-full ring-1 ring-inset ring-forest/15 transition-colors hover:bg-paper-2 lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={t(menuOpen ? ui.nav.close : ui.nav.open)}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className="relative block h-3 w-5" aria-hidden="true">
              <m.span
                className="absolute left-0 top-0 h-[2px] w-5 rounded-full bg-forest"
                animate={menuOpen ? { y: 5, rotate: 45 } : { y: 0, rotate: 0 }}
                transition={{ duration: 0.35, ease: EASE }}
              />
              <m.span
                className="absolute bottom-0 left-0 h-[2px] w-5 rounded-full bg-forest"
                animate={menuOpen ? { y: -5, rotate: -45 } : { y: 0, rotate: 0 }}
                transition={{ duration: 0.35, ease: EASE }}
              />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <m.div
            id="mobile-menu"
            className="fixed inset-x-0 bottom-0 top-[var(--header-h)] z-[-1] overflow-y-auto bg-paper lg:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <nav aria-label={t(ui.nav.mobile)} className="wrap flex min-h-full flex-col gap-8 pb-10 pt-8">
              <ul className="flex flex-col">
                {NAV.map((item, i) => (
                  <m.li
                    key={item.id}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * i + 0.05, duration: 0.5, ease: EASE }}
                    className="border-b border-forest/10"
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={() => setMenuOpen(false)}
                      className="flex min-h-16 items-center justify-between font-display text-step-3 font-semibold tracking-[-0.02em]"
                    >
                      {t(item.label)}
                    </a>
                  </m.li>
                ))}
              </ul>
              <m.div
                className="mt-auto flex flex-wrap items-center justify-between gap-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <LangSwitch />
                <a
                  href="#kontakt"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex min-h-12 items-center rounded-full bg-forest px-6 font-display font-semibold text-paper"
                >
                  {t(ui.nav.cta)}
                </a>
              </m.div>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </m.header>
  )
}
