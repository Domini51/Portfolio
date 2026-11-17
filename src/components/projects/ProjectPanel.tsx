import { m, useIsPresent } from 'motion/react'
import { lazy, Suspense, useCallback, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { projectCards, type ProjectSlug } from '../../data/projects'
import { useLang } from '../../i18n/LanguageProvider'
import { ui } from '../../i18n/strings'
import { toneBg } from '../sections/Projects'
import { EASE } from '../ui/Reveal'

const WebDetail = lazy(() => import('./WebDetail'))
const JarvisDetail = lazy(() => import('./JarvisDetail'))
const ViceCityDetail = lazy(() => import('./ViceCityDetail'))

export function ProjectPanel({ slug, onClose }: { slug: ProjectSlug; onClose: (then?: string) => void }) {
  const { t } = useLang()
  const card = projectCards.find((p) => p.slug === slug)!
  const dark = card.tone === 'forest'
  const closeRef = useRef<HTMLButtonElement>(null)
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
    const t = setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 50)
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
        if (e.shiftKey && document.activeElement === first) {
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
          className={`pointer-events-auto absolute inset-0 overflow-y-auto overscroll-contain rounded-[26px] ${dark ? 'on-forest text-cream-on-forest' : 'text-forest'}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.35, delay: 0.25 } }}
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
        >
          <div
            className={`sticky top-0 z-10 border-b backdrop-blur-md ${dark ? 'border-cream-on-forest/10 bg-forest/85' : 'border-forest/10'}`}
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
                ref={closeRef}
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
        </m.div>
      </div>
    </div>,
    document.body,
  )
}
