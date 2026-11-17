import { AnimatePresence, m, useIsPresent, useMotionValue, useReducedMotion } from 'motion/react'
import { lazy, Suspense, useCallback, useEffect, useRef, useState, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { projectCards, type ProjectSlug } from '../../data/projects'
import { useLang } from '../../i18n/LanguageProvider'
import { ui } from '../../i18n/strings'
import { toneBg } from '../sections/Projects'
import { EASE } from '../ui/Reveal'

const WebDetail = lazy(() => import('./WebDetail'))
const JarvisDetail = lazy(() => import('./JarvisDetail'))
const ViceCityDetail = lazy(() => import('./ViceCityDetail'))

/** Tenký pruh pod hlavičkou panela – ukazuje, koľko obsahu je už prečítané. */
function ScrollProgress({ container }: { container: RefObject<HTMLDivElement | null> }) {
  const scrollYProgress = useMotionValue(0)
  useEffect(() => {
    const el = container.current
    if (!el) return
    // počítame sami – obsah detailu sa dočítava neskôr a mení výšku
    const update = () => {
      const max = el.scrollHeight - el.clientHeight
      scrollYProgress.set(max > 0 ? Math.min(1, el.scrollTop / max) : 0)
    }
    update()
    el.addEventListener('scroll', update, { passive: true })
    const ro = new ResizeObserver(update)
    Array.from(el.children).forEach((child) => ro.observe(child))
    return () => {
      el.removeEventListener('scroll', update)
      ro.disconnect()
    }
  }, [container, scrollYProgress])
  return (
    <m.div
      aria-hidden="true"
      className="absolute inset-x-0 -bottom-px h-[3px] origin-left bg-oak"
      style={{ scaleX: scrollYProgress }}
    />
  )
}

/**
 * Nápoveda „Scrolluj ďalej“ + jemné stmavenie spodku, kým obsah pokračuje.
 * Šípka zmizne, keď návštevník začne scrollovať; stmavenie zmizne na konci obsahu.
 */
function ScrollHint({ container, bg, dark }: { container: RefObject<HTMLDivElement | null>; bg: string; dark: boolean }) {
  const { t } = useLang()
  const reduce = useReducedMotion()
  const [state, setState] = useState({ scrollable: false, scrolled: false, atEnd: false })

  useEffect(() => {
    const el = container.current
    if (!el) return
    const update = () => {
      const max = el.scrollHeight - el.clientHeight
      setState((prev) => {
        const next = { scrollable: max > 80, scrolled: prev.scrolled || el.scrollTop > 40, atEnd: el.scrollTop > max - 60 }
        return next.scrollable === prev.scrollable && next.scrolled === prev.scrolled && next.atEnd === prev.atEnd ? prev : next
      })
    }
    update()
    el.addEventListener('scroll', update, { passive: true })
    // obsah detailu sa načítava postupne – výšku sledujeme
    const ro = new ResizeObserver(update)
    Array.from(el.children).forEach((child) => ro.observe(child))
    ro.observe(el)
    return () => {
      el.removeEventListener('scroll', update)
      ro.disconnect()
    }
  }, [container])

  const showFade = state.scrollable && !state.atEnd
  const showHint = state.scrollable && !state.scrolled

  return (
    <div className="pointer-events-none sticky bottom-0 z-10 -mt-32 flex h-32 items-end justify-center pb-[max(1.25rem,env(safe-area-inset-bottom))]">
      <m.div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ backgroundImage: `linear-gradient(to bottom, ${bg}00, ${bg}e6 70%, ${bg})` }}
        initial={false}
        animate={{ opacity: showFade ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      />
      <AnimatePresence>
        {showHint && (
          <m.button
            type="button"
            onClick={() => container.current?.scrollBy({ top: container.current.clientHeight * 0.75, behavior: reduce ? 'auto' : 'smooth' })}
            className={`pointer-events-auto relative inline-flex min-h-11 items-center gap-2 rounded-full px-5 font-display text-[0.92rem] font-semibold shadow-[var(--shadow-lift)] ${
              dark ? 'bg-cream-on-forest text-forest' : 'bg-forest text-paper'
            }`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0, transition: { delay: 1.1, duration: 0.5, ease: EASE } }}
            exit={{ opacity: 0, y: 8, transition: { duration: 0.25 } }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
          >
            {t(ui.projects.scrollMore)}
            <m.svg
              viewBox="0 0 16 16"
              className="size-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              animate={reduce ? undefined : { y: [0, 3, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path d="M8 3v10M4 9l4 4 4-4" />
            </m.svg>
          </m.button>
        )}
      </AnimatePresence>
    </div>
  )
}

export function ProjectPanel({ slug, onClose }: { slug: ProjectSlug; onClose: (then?: string) => void }) {
  const { t } = useLang()
  const card = projectCards.find((p) => p.slug === slug)!
  const dark = card.tone === 'forest'
  const panelRef = useRef<HTMLDivElement>(null)
  const isPresent = useIsPresent()
  const presentRef = useRef(isPresent)
  presentRef.current = isPresent
  /** undefined = ešte sa nezatvára, null = späť na kartu, string = id sekcie, kam ísť */
  const closingTo = useRef<string | null | undefined>(undefined)

  const close = useCallback(
    (then?: string) => {
      if (closingTo.current !== undefined || !presentRef.current) return
      closingTo.current = then ?? null
      onClose(then)
    },
    [onClose],
  )

  useEffect(() => {
    const returnTo = document.getElementById(`card-${slug}`)
    // fokus na panel (nie na ×) – krúžok fokusu sa tak ukáže len pri ovládaní klávesnicou
    // a šípkami / medzerníkom sa dá hneď scrollovať
    const t = setTimeout(() => panelRef.current?.focus({ preventScroll: true }), 50)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'Tab' && panelRef.current) {
        // fokus ostáva v paneli
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])',
        )
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (!first || !last) return
        if (e.shiftKey && (document.activeElement === first || document.activeElement === panelRef.current)) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(t)
      window.removeEventListener('keydown', onKey)
      const target = closingTo.current ? document.getElementById(closingTo.current) : returnTo
      target?.focus({ preventScroll: true })
    }
  }, [slug, close])

  const goContact = () => close('kontakt')

  return createPortal(
    <div className="fixed inset-0 z-[var(--z-panel)]" role="dialog" aria-modal="true" aria-labelledby="panel-title">
      <m.div
        className="absolute inset-0 bg-forest-ink/45 backdrop-blur-[2px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
        onClick={() => close()}
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute inset-0 md:inset-3 lg:inset-5">
        <m.div
          layoutId={`card-bg-${slug}`}
          className="absolute inset-0"
          style={{ backgroundColor: toneBg(slug), borderRadius: 26 }}
          transition={{ duration: 0.6, ease: EASE }}
        />
        <m.div
          ref={panelRef}
          tabIndex={-1}
          className={`pointer-events-auto absolute inset-0 overflow-y-auto outline-none overscroll-contain rounded-[26px] ${dark ? 'on-forest text-cream-on-forest' : 'text-forest'}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.35, delay: 0.25 } }}
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
        >
          <div
            className={`sticky top-0 z-20 border-b backdrop-blur-md ${dark ? 'border-cream-on-forest/10 bg-forest/85' : 'border-forest/10'}`}
            style={dark ? undefined : { backgroundColor: `${toneBg(slug)}d9` }}
          >
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-[var(--gutter)]">
              <button
                type="button"
                onClick={() => close()}
                className="group inline-flex min-h-11 items-center gap-2 rounded-full pr-3 font-display text-[0.95rem] font-semibold"
              >
                <span
                  aria-hidden="true"
                  className={`grid size-9 place-items-center rounded-full ring-1 ring-inset transition-transform duration-300 group-hover:-translate-x-1 ${dark ? 'ring-cream-on-forest/30' : 'ring-forest/20'}`}
                >
                  <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M10 3 5 8l5 5" />
                  </svg>
                </span>
                <span className="hidden sm:inline">{t(ui.projects.back)}</span>
              </button>
              <button
                type="button"
                onClick={() => close()}
                aria-label={t(ui.projects.close)}
                className={`grid size-11 place-items-center rounded-full ring-1 ring-inset transition-transform duration-300 hover:rotate-90 ${dark ? 'ring-cream-on-forest/30' : 'ring-forest/20'}`}
              >
                <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                  <path d="m4 4 8 8M12 4l-8 8" />
                </svg>
              </button>
            </div>
            <ScrollProgress container={panelRef} />
          </div>

          <div className="mx-auto max-w-6xl px-[var(--gutter)] pb-20 pt-10 sm:pt-14">
            <m.h2
              id="panel-title"
              className="font-display text-step-4 font-bold tracking-[-0.035em]"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.3 }}
            >
              {t(card.title)}
            </m.h2>
            <Suspense fallback={<div className="min-h-[60vh]" />}>
              {slug === 'weby' && <WebDetail onContact={goContact} />}
              {slug === 'jarvis' && <JarvisDetail />}
              {slug === 'vice-city' && <ViceCityDetail />}
            </Suspense>
          </div>
          <ScrollHint container={panelRef} bg={dark ? '#1E3B2F' : toneBg(slug)} dark={dark} />
        </m.div>
      </div>
    </div>,
    document.body,
  )
}
