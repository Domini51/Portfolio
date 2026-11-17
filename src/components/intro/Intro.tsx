import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useLang } from '../../i18n/LanguageProvider'
import { ui } from '../../i18n/strings'
import { CursorGlyph } from '../ui/Cursor'

const NAME = 'Dominik Škorvánek'
export const INTRO_KEY = 'ds-intro-seen'

export function shouldPlayIntro() {
  // ?intro=0 – úvod sa preskočí (na testy a pri zdieľaní odkazu)
  if (new URLSearchParams(window.location.search).get('intro') === '0') return false
  try {
    if (sessionStorage.getItem(INTRO_KEY)) return false
  } catch {
    return false
  }
  // Pri otvorení konkrétneho projektu (#jarvis…) úvod nezdržiava.
  return !['#weby', '#jarvis', '#vice-city'].includes(window.location.hash)
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

/**
 * Úvod – variant „Kurzor“: kurzor s menovkou napíše meno, ťahom označí plochu
 * a z výberu sa odkryje stránka. Celkovo ~2 s, raz za reláciu, dá sa preskočiť.
 */
export function Intro({ onReveal, onDone }: { onReveal: () => void; onDone: () => void }) {
  const { t } = useLang()
  const reduce = useReducedMotion()
  const textRef = useRef<HTMLSpanElement>(null)
  const [typed, setTyped] = useState(0)
  const [pressed, setPressed] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const finished = useRef(false)

  const x = useMotionValue(typeof window === 'undefined' ? 0 : window.innerWidth * 0.82)
  const y = useMotionValue(typeof window === 'undefined' ? 0 : window.innerHeight * 0.92)
  const selX = useMotionValue(0)
  const selY = useMotionValue(0)
  const selW = useTransform(() => Math.max(0, x.get() - selX.get()))
  const selH = useTransform(() => Math.max(0, y.get() - selY.get()))
  const [selecting, setSelecting] = useState(false)

  const finish = useCallback(() => {
    if (finished.current) return
    finished.current = true
    try {
      sessionStorage.setItem(INTRO_KEY, '1')
    } catch {
      /* súkromné okno – úvod sa môže zobraziť znova, nevadí */
    }
    setLeaving(true)
    onReveal()
  }, [onReveal])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && finish()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [finish])

  useEffect(() => {
    let cancelled = false
    const run = async () => {
      if (reduce) {
        setTyped(NAME.length)
        await wait(900)
        if (!cancelled) finish()
        return
      }
      const rect = textRef.current?.getBoundingClientRect()
      const startX = rect ? rect.left - 6 : window.innerWidth * 0.1
      const startY = rect ? rect.bottom + 4 : window.innerHeight * 0.55

      // 1) kurzor priletí k miestu, kde začne písať
      await animate([
        [x, startX, { duration: 0.3, ease: [0.22, 1, 0.36, 1] }],
        [y, startY, { duration: 0.3, ease: [0.22, 1, 0.36, 1], at: '<' }],
      ])
      if (cancelled) return
      setPressed(true)
      await wait(70)
      setPressed(false)

      // 2) napíše meno
      for (let i = 1; i <= NAME.length; i++) {
        if (cancelled) return
        setTyped(i)
        await wait(24)
      }
      await wait(80)

      // 3) ťahom označí plochu – z výberu sa odkryje stránka
      const fromX = window.innerWidth * 0.04
      const fromY = window.innerHeight * 0.06
      await animate([
        [x, fromX, { duration: 0.22, ease: [0.65, 0, 0.35, 1] }],
        [y, fromY, { duration: 0.22, ease: [0.65, 0, 0.35, 1], at: '<' }],
      ])
      if (cancelled) return
      selX.set(fromX)
      selY.set(fromY)
      setSelecting(true)
      setPressed(true)
      await animate([
        [x, window.innerWidth * 0.97, { duration: 0.36, ease: [0.65, 0, 0.35, 1] }],
        [y, window.innerHeight * 0.95, { duration: 0.36, ease: [0.65, 0, 0.35, 1], at: '<' }],
      ])
      setPressed(false)
      if (!cancelled) finish()
    }
    run()
    return () => {
      cancelled = true
    }
  }, [reduce, finish, x, y, selX, selY])

  return (
    <motion.div
      className="fixed inset-0 z-[var(--z-intro)] overflow-hidden bg-paper"
      initial={{ opacity: 1 }}
      animate={leaving ? { opacity: 0 } : { opacity: 1 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      onAnimationComplete={() => leaving && onDone()}
    >
      <div className="wrap flex h-full items-center" aria-hidden="true">
        <motion.p
          className="font-display text-step-5 font-bold leading-[0.95] tracking-[-0.04em] text-forest"
          animate={leaving ? { scale: 1.04, opacity: 0 } : { scale: 1, opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          <span ref={textRef} className="relative">
            {/* neviditeľné celé meno drží šírku, aby sa riadok počas písania nehýbal */}
            <span className="invisible">{NAME}</span>
            <span className="absolute left-0 top-0 w-[calc(100%+0.3em)]">
              {NAME.slice(0, typed)}
              <span className="ml-1 inline-block h-[0.82em] w-[0.06em] translate-y-[0.08em] bg-oak align-baseline [animation:caret_0.9s_steps(1)_infinite]" />
            </span>
          </span>
        </motion.p>
      </div>

      {selecting && (
        <svg className="pointer-events-none absolute inset-0 size-full" aria-hidden="true">
          <motion.rect
            x={selX}
            y={selY}
            width={selW}
            height={selH}
            rx="6"
            fill="rgb(160 113 63 / 0.10)"
            stroke="#A0713F"
            strokeWidth="1.5"
            strokeDasharray="6 5"
          />
        </svg>
      )}

      {!reduce && (
        <motion.div className="pointer-events-none absolute left-0 top-0" style={{ x, y }} aria-hidden="true">
          <CursorGlyph label="Dominik" color="#1E3B2F" pressed={pressed} />
        </motion.div>
      )}

      <button
        type="button"
        onClick={finish}
        className="absolute bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-[var(--gutter)] min-h-11 rounded-full px-5 font-display text-[0.95rem] font-semibold text-forest ring-1 ring-inset ring-forest/25 transition-colors hover:bg-paper-2"
      >
        {t(ui.introSkip)}
      </button>
    </motion.div>
  )
}
