import { m, useReducedMotion, type Variants } from 'motion/react'
import { EASE } from '../ui/Reveal'

/**
 * Malé živé ilustrácie na kartách projektov. Reagujú na hover celej karty
 * (varianty „rest“ / „hover“ sa dedia z rodiča).
 */

export function WebVisual() {
  const blocks = [
    { cls: 'left-[6%] right-[6%] top-[14%] h-[9%] bg-forest/80', dx: -30, dy: -10 },
    { cls: 'left-[6%] w-[52%] top-[31%] h-[10%] bg-forest', dx: -40, dy: 10 },
    { cls: 'left-[6%] w-[38%] top-[45%] h-[6%] bg-forest/35', dx: -20, dy: 20 },
    { cls: 'left-[6%] w-[22%] top-[57%] h-[10%] rounded-full bg-oak', dx: -10, dy: 30 },
    { cls: 'right-[6%] w-[30%] top-[31%] h-[36%] bg-oak-light', dx: 40, dy: -10 },
    { cls: 'left-[6%] w-[27%] top-[74%] h-[17%] bg-paper-3', dx: -20, dy: 40 },
    { cls: 'left-[36.5%] w-[27%] top-[74%] h-[17%] bg-paper-3', dx: 0, dy: 50 },
    { cls: 'right-[6%] w-[27%] top-[74%] h-[17%] bg-paper-3', dx: 20, dy: 40 },
  ]
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[10px] bg-[#fbf8f2] shadow-[0_1px_0_rgb(30_59_47/0.08),0_14px_30px_-18px_rgb(30_59_47/0.5)] ring-1 ring-forest/10">
      <div className="absolute inset-x-0 top-0 flex h-[8%] items-center gap-[1.5%] bg-paper-2 px-[3%]">
        <span className="size-[1.6%] min-h-1 min-w-1 rounded-full bg-forest/25" />
        <span className="size-[1.6%] min-h-1 min-w-1 rounded-full bg-forest/25" />
        <span className="size-[1.6%] min-h-1 min-w-1 rounded-full bg-forest/25" />
      </div>
      {blocks.map((b, i) => (
        <m.span
          key={i}
          className={`absolute rounded-[3px] ${b.cls}`}
          variants={{
            rest: { x: 0, y: 0, opacity: 1, transition: { duration: 0.5, ease: EASE } },
            hover: {
              x: [0, b.dx, 0],
              y: [0, b.dy, 0],
              opacity: [1, 0, 1],
              transition: { duration: 0.9, ease: EASE, delay: i * 0.05, times: [0, 0.35, 1] },
            },
          }}
        />
      ))}
    </div>
  )
}

/** Pri obmedzenom pohybe ostávajú ilustrácie v pokoji (žiadne nekonečné slučky). */
const still = (v: Variants, reduce: boolean | null): Variants => (reduce ? { rest: v.rest!, hover: v.rest! } : v)

export function JarvisVisual() {
  const reduce = useReducedMotion()
  const bars = Array.from({ length: 28 })
  return (
    <div className="relative grid aspect-[16/10] w-full place-items-center overflow-hidden">
      {[0, 1, 2].map((i) => (
        <m.span
          key={i}
          className="absolute aspect-square rounded-full border border-cream-on-forest/25"
          style={{ width: `${34 + i * 20}%` }}
          variants={still(
            {
              rest: { scale: 1, opacity: 1 },
              hover: { scale: [1, 1.08, 1], opacity: [1, 0.5, 1], transition: { duration: 1.2, delay: i * 0.12, repeat: Infinity } },
            },
            reduce,
          )}
        />
      ))}
      <div className="absolute aspect-square w-[34%]">
        {bars.map((_, i) => (
          <span
            key={i}
            className="absolute left-1/2 top-1/2 h-1/2 w-px origin-top"
            style={{ transform: `rotate(${(360 / bars.length) * i}deg)` }}
          >
            <m.span
              className="absolute left-0 top-[78%] h-[22%] w-[2px] origin-top rounded-full bg-oak-light"
              variants={still(
                {
                  rest: { scaleY: 0.35 },
                  hover: {
                    scaleY: [0.35, 1, 0.5, 0.9, 0.35],
                    transition: { duration: 1.1, repeat: Infinity, delay: (i % 7) * 0.08 },
                  },
                },
                reduce,
              )}
            />
          </span>
        ))}
      </div>
      <m.span
        className="relative aspect-square w-[16%] rounded-full bg-cream-on-forest shadow-[0_0_0_6px_rgb(239_231_216/0.08)]"
        variants={still({ rest: { scale: 1 }, hover: { scale: [1, 0.9, 1], transition: { duration: 1.1, repeat: Infinity } } }, reduce)}
      />
    </div>
  )
}

/** Investičná banka – mini okno aplikácie: koláčový graf, rozpočet a krivka ceny. */
export function BankVisual() {
  const reduce = useReducedMotion()
  // koláč: obvod kruhu r=15.9 ≈ 100 → dĺžky segmentov sú priamo percentá
  const slices = [
    { pct: 42, offset: 0, cls: 'stroke-forest' },
    { pct: 26, offset: -42, cls: 'stroke-oak' },
    { pct: 18, offset: -68, cls: 'stroke-forest-2/60' },
    { pct: 14, offset: -86, cls: 'stroke-paper-3' },
  ]
  const budgets = [
    { w: 0.72, cls: 'bg-forest' },
    { w: 0.48, cls: 'bg-oak' },
    { w: 0.88, cls: 'bg-oak-ink' },
  ]
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[10px] bg-[#fbf8f2] shadow-[0_1px_0_rgb(30_59_47/0.08),0_14px_30px_-18px_rgb(30_59_47/0.5)] ring-1 ring-forest/10">
      {/* bočný panel aplikácie */}
      <div className="absolute inset-y-0 left-0 w-[20%] bg-forest p-[2.5%]">
        <span className="block h-[7%] w-[55%] rounded-sm bg-oak-light" />
        {[0, 1, 2, 3, 4].map((i) => (
          <m.span
            key={i}
            className={`mt-[22%] block h-[4%] rounded-sm ${i === 2 ? 'w-[80%] bg-cream-on-forest' : 'w-[62%] bg-cream-on-forest/35'}`}
            variants={{ rest: { x: 0 }, hover: { x: i === 2 ? 3 : 0, transition: { duration: 0.4, ease: EASE } } }}
          />
        ))}
      </div>

      {/* koláčový graf výdavkov */}
      <svg viewBox="0 0 36 36" className="absolute left-[25%] top-[12%] w-[30%] -rotate-90" aria-hidden="true">
        <circle cx="18" cy="18" r="15.9" fill="none" className="stroke-forest/10" strokeWidth="5" />
        {slices.map((sl, i) => (
          <m.circle
            key={i}
            cx="18"
            cy="18"
            r="15.9"
            fill="none"
            strokeWidth="5"
            className={sl.cls}
            strokeDashoffset={sl.offset}
            variants={still(
              {
                rest: { strokeDasharray: `${sl.pct} ${100 - sl.pct}`, transition: { duration: 0.5, ease: EASE } },
                hover: {
                  strokeDasharray: [`0 100`, `${sl.pct} ${100 - sl.pct}`],
                  transition: { duration: 0.8, ease: EASE, delay: i * 0.12 },
                },
              },
              reduce,
            )}
          />
        ))}
      </svg>

      {/* rozpočet v kategóriách – progress bary */}
      <div className="absolute right-[6%] top-[14%] w-[34%] space-y-[9%]">
        {budgets.map((b, i) => (
          <div key={i}>
            <span className="block h-[0.3rem] w-[45%] rounded-sm bg-forest/25" />
            <span className="mt-[5%] block h-[0.45rem] overflow-hidden rounded-full bg-forest/10">
              <m.span
                className={`block h-full origin-left rounded-full ${b.cls}`}
                variants={still(
                  {
                    rest: { scaleX: b.w, transition: { duration: 0.5, ease: EASE } },
                    hover: { scaleX: [0.05, b.w], transition: { duration: 0.9, ease: EASE, delay: 0.15 + i * 0.1 } },
                  },
                  reduce,
                )}
              />
            </span>
          </div>
        ))}
      </div>

      {/* krivka ceny investície */}
      <svg viewBox="0 0 100 30" className="absolute bottom-[8%] left-[25%] h-[26%] w-[69%]" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 28 H100" className="stroke-forest/10" strokeWidth="0.6" fill="none" />
        <m.path
          d="M0 24 L12 20 L22 22 L34 14 L46 17 L58 9 L70 12 L82 5 L100 7"
          fill="none"
          className="stroke-forest"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          variants={still(
            {
              rest: { pathLength: 1, transition: { duration: 0.5 } },
              hover: { pathLength: [0, 1], transition: { duration: 1.1, ease: EASE, delay: 0.2 } },
            },
            reduce,
          )}
        />
      </svg>
    </div>
  )
}
