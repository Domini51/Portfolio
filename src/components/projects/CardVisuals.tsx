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

export function ViceCityVisual() {
  const reduce = useReducedMotion()
  const phones = [
    { rot: -10, x: -46, label: 'TikTok' },
    { rot: 0, x: 0, label: 'Shorts' },
    { rot: 10, x: 46, label: 'Reels' },
  ]
  return (
    <div className="relative grid aspect-[16/10] w-full place-items-center overflow-hidden">
      {phones.map((p, i) => (
        <m.div
          key={p.label}
          className="absolute aspect-[9/16] w-[24%] overflow-hidden rounded-[12%/7%] bg-forest p-[3%] shadow-[0_14px_30px_-16px_rgb(30_59_47/0.6)]"
          style={{ zIndex: i === 1 ? 2 : 1 }}
          variants={{
            rest: { rotate: p.rot * 0.6, x: `${p.x * 0.7}%`, y: i === 1 ? -4 : 6, transition: { duration: 0.5, ease: EASE } },
            hover: { rotate: p.rot, x: `${p.x}%`, y: i === 1 ? -12 : 4, transition: { duration: 0.6, ease: EASE } },
          }}
        >
          <div className="relative size-full overflow-hidden rounded-[10%/6%] bg-forest-2">
            <m.span
              className="absolute inset-x-[12%] bottom-[18%] h-[6%] origin-left rounded-full bg-oak-light"
              variants={still({ rest: { scaleX: 0.55 }, hover: { scaleX: [0.2, 1], transition: { duration: 1.4, repeat: Infinity, delay: i * 0.2 } } }, reduce)}
            />
            <span className="absolute inset-x-[12%] bottom-[30%] h-[4%] rounded-full bg-cream-on-forest/40" />
            <span className="absolute left-1/2 top-[38%] size-[22%] -translate-x-1/2 rounded-full border-2 border-cream-on-forest/60" />
          </div>
        </m.div>
      ))}
    </div>
  )
}
