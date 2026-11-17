import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'

export type OrbState = 'listening' | 'thinking' | 'speaking'

const BAR_COUNT = 64

/**
 * Jarvisov „hlasový“ kruh. Stavy: počúva (reaguje na blízkosť kurzora),
 * premýšľa (točiace sa oblúky), rozpráva (vlna okolo jadra). Bez mikrofónu.
 */
export function JarvisOrb({
  state,
  onPointerActive,
  labels,
}: {
  state: OrbState
  onPointerActive: (active: boolean) => void
  labels: Record<OrbState, string>
}) {
  const reduce = useReducedMotion()
  const wrapRef = useRef<HTMLDivElement>(null)
  const barsRef = useRef<(SVGRectElement | null)[]>([])
  const coreRef = useRef<SVGCircleElement>(null)
  const proximity = useRef(0)
  const stateRef = useRef(state)
  stateRef.current = state

  // Animácia vlny – priamo cez atribúty, bez re-renderu (60 fps)
  useEffect(() => {
    if (reduce) return
    let raf = 0
    let visible = true
    const io = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting
      if (visible) raf = requestAnimationFrame(tick)
    })
    if (wrapRef.current) io.observe(wrapRef.current)
    const start = performance.now()
    let smooth = 0
    const tick = (now: number) => {
      if (!visible) return
      const t = (now - start) / 1000
      const s = stateRef.current
      const target = s === 'speaking' ? 1 : s === 'listening' ? 0.25 + proximity.current * 0.55 : 0.12
      smooth += (target - smooth) * 0.08
      for (let i = 0; i < BAR_COUNT; i++) {
        const bar = barsRef.current[i]
        if (!bar) continue
        const a = (i / BAR_COUNT) * Math.PI * 2
        const wave =
          Math.sin(t * 6 + a * 3) * 0.5 + Math.sin(t * 9.3 - a * 5) * 0.3 + Math.sin(t * 3.1 + a * 7) * 0.2
        const len = 4 + smooth * (10 + wave * 14) + (s === 'thinking' ? Math.sin(t * 4 + i * 0.4) * 2 : 0)
        bar.setAttribute('height', Math.max(2, len).toFixed(2))
      }
      if (coreRef.current) {
        const pulse = s === 'speaking' ? 1 + Math.sin(t * 11) * 0.035 : s === 'listening' ? 1 + proximity.current * 0.06 : 1 + Math.sin(t * 2.4) * 0.02
        coreRef.current.setAttribute('r', (38 * pulse).toFixed(2))
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [reduce])

  const onMove = (e: React.PointerEvent) => {
    const r = wrapRef.current?.getBoundingClientRect()
    if (!r) return
    const dx = e.clientX - (r.left + r.width / 2)
    const dy = e.clientY - (r.top + r.height / 2)
    const d = Math.hypot(dx, dy) / (r.width / 2)
    proximity.current = Math.max(0, Math.min(1, 1.2 - d))
  }

  return (
    <div
      ref={wrapRef}
      className="relative mx-auto aspect-square w-full max-w-[26rem] touch-pan-y select-none"
      onPointerEnter={() => onPointerActive(true)}
      onPointerLeave={() => {
        proximity.current = 0
        onPointerActive(false)
      }}
      onPointerMove={onMove}
    >
      {/* vlny „počúvania“ */}
      <AnimatePresence>
        {state === 'listening' &&
          [0, 1, 2].map((i) => (
            <motion.span
              key={i}
              aria-hidden="true"
              className="absolute inset-[22%] rounded-full border border-oak-light/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ animation: `ripple 2.4s ${i * 0.8}s ease-out infinite` }}
            />
          ))}
      </AnimatePresence>

      <svg viewBox="0 0 300 300" className="relative size-full" aria-hidden="true">
        <defs>
          <radialGradient id="orb-core" cx="50%" cy="42%" r="60%">
            <stop offset="0%" stopColor="#F3EDE2" />
            <stop offset="70%" stopColor="#E6D3B8" />
            <stop offset="100%" stopColor="#A0713F" />
          </radialGradient>
        </defs>
        <circle cx="150" cy="150" r="128" fill="none" stroke="#EFE7D8" strokeOpacity="0.12" />
        <circle cx="150" cy="150" r="104" fill="none" stroke="#EFE7D8" strokeOpacity="0.18" strokeDasharray="2 6" />

        {/* oblúky „premýšľania“ */}
        <g
          style={{
            transformOrigin: '150px 150px',
            animation: state === 'thinking' ? 'spin 2.2s linear infinite' : 'spin 14s linear infinite',
            opacity: state === 'thinking' ? 1 : 0.35,
            transition: 'opacity .5s',
          }}
        >
          <circle cx="150" cy="150" r="116" fill="none" stroke="#E6D3B8" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="90 640" />
          <circle cx="150" cy="150" r="116" fill="none" stroke="#A0713F" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="40 690" strokeDashoffset="-360" />
        </g>

        {/* vlna okolo jadra */}
        <g>
          {Array.from({ length: BAR_COUNT }).map((_, i) => (
            <rect
              key={i}
              ref={(el) => {
                barsRef.current[i] = el
              }}
              x="148.75"
              y="198"
              width="2.5"
              height="6"
              rx="1.25"
              fill="#E6D3B8"
              opacity={0.85}
              transform={`rotate(${(360 / BAR_COUNT) * i} 150 150)`}
            />
          ))}
        </g>

        <circle ref={coreRef} cx="150" cy="150" r="38" fill="url(#orb-core)" />
        <circle cx="150" cy="150" r="46" fill="none" stroke="#EFE7D8" strokeOpacity="0.35" />
      </svg>

      <div className="pointer-events-none absolute inset-x-0 bottom-[6%] text-center" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.span
            key={state}
            className="inline-block font-display text-[0.95rem] font-semibold text-cream-on-forest"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            {labels[state]}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  )
}
