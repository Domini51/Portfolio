import { motion, useInView, useReducedMotion, type Variants } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { CursorGlyph } from '../ui/Cursor'

/**
 * Monitor, na ktorom tri kurzory (Dominik, Claude, Jarvis) skladajú webstránku.
 * Beží v slučke, len keď je monitor na obrazovke. Pri obmedzenom pohybe ukáže hotový web.
 */

type CursorId = 'dominik' | 'claude' | 'jarvis'
type Piece = 'nav' | 'logo' | 'links' | 'title' | 'text' | 'heroImg' | 'cta' | 'cards' | 'cardImgs' | 'color' | 'done'
type Step = { at: number; who: CursorId; x: number; y: number; click?: Piece }

const CURSORS: Record<CursorId, { label: string; color: string; home: [number, number] }> = {
  dominik: { label: 'Dominik', color: '#1E3B2F', home: [12, 108] },
  claude: { label: 'Claude', color: '#A0713F', home: [50, 112] },
  jarvis: { label: 'Jarvis', color: '#4E7A64', home: [92, 108] },
}

const LOOP = 11000
const STEPS: Step[] = [
  { at: 200, who: 'dominik', x: 48, y: 5 },
  { at: 950, who: 'dominik', x: 48, y: 5, click: 'nav' },
  { at: 400, who: 'claude', x: 16, y: 25 },
  { at: 1300, who: 'claude', x: 16, y: 25, click: 'title' },
  { at: 700, who: 'jarvis', x: 74, y: 34 },
  { at: 1900, who: 'jarvis', x: 74, y: 34, click: 'heroImg' },
  { at: 1700, who: 'dominik', x: 9, y: 5 },
  { at: 2200, who: 'dominik', x: 9, y: 5, click: 'logo' },
  { at: 2400, who: 'claude', x: 18, y: 41 },
  { at: 2900, who: 'claude', x: 18, y: 41, click: 'text' },
  { at: 2900, who: 'jarvis', x: 84, y: 5 },
  { at: 3500, who: 'jarvis', x: 84, y: 5, click: 'links' },
  { at: 3600, who: 'dominik', x: 13, y: 54 },
  { at: 4300, who: 'dominik', x: 13, y: 54, click: 'cta' },
  { at: 4200, who: 'claude', x: 50, y: 78 },
  { at: 4900, who: 'claude', x: 50, y: 78, click: 'cards' },
  { at: 4800, who: 'jarvis', x: 30, y: 30 },
  { at: 5700, who: 'jarvis', x: 30, y: 30, click: 'color' },
  { at: 5800, who: 'claude', x: 80, y: 72 },
  { at: 6400, who: 'claude', x: 80, y: 72, click: 'cardImgs' },
  { at: 6600, who: 'dominik', x: 86, y: 92 },
  { at: 7300, who: 'dominik', x: 86, y: 92, click: 'done' },
  { at: 7600, who: 'jarvis', x: 64, y: 58 },
  { at: 7700, who: 'claude', x: 40, y: 60 },
]
const ALL: Piece[] = ['nav', 'logo', 'links', 'title', 'text', 'heroImg', 'cta', 'cards', 'cardImgs', 'color', 'done']

const pop: Variants = {
  out: { opacity: 0, scale: 0.7 },
  in: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 380, damping: 22 } },
}
const drawX: Variants = {
  out: { opacity: 0, scaleX: 0 },
  in: { opacity: 1, scaleX: 1, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
}

function homePositions() {
  return Object.fromEntries(Object.entries(CURSORS).map(([id, c]) => [id, { x: c.home[0], y: c.home[1] }])) as Record<
    CursorId,
    { x: number; y: number }
  >
}

export function MonitorBuilder({ label, doneLabel }: { label: string; doneLabel: string }) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.35 })
  const [built, setBuilt] = useState<Set<Piece>>(() => new Set())
  const [pos, setPos] = useState(homePositions)
  const [pressed, setPressed] = useState<Set<CursorId>>(() => new Set())
  const [small, setSmall] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => setSmall((entry?.contentRect.width ?? 800) < 560))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    if (reduce) {
      setBuilt(new Set(ALL))
      return
    }
    if (!inView) {
      setBuilt(new Set())
      setPos(homePositions())
      return
    }
    const timers: number[] = []
    const cycle = () => {
      setBuilt(new Set())
      setPos(homePositions())
      for (const step of STEPS) {
        timers.push(
          window.setTimeout(() => {
            setPos((p) => ({ ...p, [step.who]: { x: step.x, y: step.y } }))
            if (step.click) {
              const piece = step.click
              setPressed((s) => new Set(s).add(step.who))
              setBuilt((b) => new Set(b).add(piece))
              timers.push(
                window.setTimeout(() => setPressed((s) => {
                  const n = new Set(s)
                  n.delete(step.who)
                  return n
                }), 220),
              )
            }
          }, step.at),
        )
      }
      timers.push(window.setTimeout(() => setPos(homePositions()), 9300))
      timers.push(window.setTimeout(cycle, LOOP))
    }
    cycle()
    return () => timers.forEach(clearTimeout)
  }, [inView, reduce])

  const has = (p: Piece) => built.has(p)
  const st = (p: Piece) => (has(p) ? 'in' : 'out')
  const tinted = has('color')

  return (
    <figure ref={ref} className="mx-auto w-full max-w-4xl" aria-label={label}>
      {/* rám monitora */}
      <div className="rounded-[clamp(10px,2vw,22px)] bg-forest-ink p-[clamp(6px,1.4vw,16px)] shadow-[0_40px_80px_-40px_rgb(22_41_31/0.7)]">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[clamp(4px,0.8vw,8px)] bg-white" aria-hidden="true">
          {/* pozadie hera – Jarvis ho „zafarbí“ */}
          <motion.div
            className="absolute inset-x-0 top-[10%] h-[52%] origin-left bg-[#F3EDE2]"
            initial={false}
            animate={{ scaleX: tinted ? 1 : 0, opacity: tinted ? 1 : 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          />
          {/* navigácia */}
          <motion.div
            className="absolute inset-x-0 top-0 h-[10%] origin-left border-b border-black/5"
            variants={drawX}
            initial={false}
            animate={st('nav')}
            style={{ backgroundColor: tinted ? '#1E3B2F' : '#ffffff', transition: 'background-color .6s' }}
          />
          <motion.div
            className="absolute left-[4%] top-[3%] h-[4%] w-[9%] rounded-[3px] bg-oak"
            variants={pop}
            initial={false}
            animate={st('logo')}
          />
          <motion.div className="absolute right-[4%] top-[3.6%] flex h-[3%] w-[34%] items-stretch gap-[6%]" variants={pop} initial={false} animate={st('links')}>
            {[0, 1, 2].map((i) => (
              <span key={i} className="flex-1 rounded-full" style={{ backgroundColor: tinted ? '#EFE7D8' : '#c9c2b4', transition: 'background-color .6s' }} />
            ))}
            <span className="flex-[1.3] rounded-full bg-oak" />
          </motion.div>
          {/* nadpis hera */}
          <motion.div className="absolute left-[6%] top-[19%] w-[44%] space-y-[4%]" initial={false} animate={st('title')} variants={{ out: {}, in: { transition: { staggerChildren: 0.12 } } }}>
            <motion.span variants={drawX} className="block origin-left rounded-[3px] bg-forest" style={{ height: 'clamp(6px, 2.4vw, 22px)' }} />
            <motion.span variants={drawX} className="block w-[72%] origin-left rounded-[3px] bg-forest" style={{ height: 'clamp(6px, 2.4vw, 22px)' }} />
          </motion.div>
          {/* text hera */}
          <motion.div className="absolute left-[6%] top-[38%] w-[40%] space-y-[3%]" initial={false} animate={st('text')} variants={{ out: {}, in: { transition: { staggerChildren: 0.08 } } }}>
            {[100, 92, 64].map((w) => (
              <motion.span key={w} variants={drawX} className="block origin-left rounded-full bg-forest/25" style={{ width: `${w}%`, height: 'clamp(2px, 0.6vw, 6px)' }} />
            ))}
          </motion.div>
          {/* tlačidlo */}
          <motion.div className="absolute left-[6%] top-[50.5%] h-[7%] w-[15%] rounded-full bg-forest" variants={pop} initial={false} animate={st('cta')}>
            <span className="absolute inset-x-[22%] top-1/2 h-[14%] -translate-y-1/2 rounded-full bg-paper/80" />
          </motion.div>
          {/* obrázok hera */}
          <motion.div className="absolute right-[6%] top-[17%] h-[38%] w-[38%] overflow-hidden rounded-[6px] bg-oak-light" variants={pop} initial={false} animate={st('heroImg')}>
            <span className="absolute right-[16%] top-[18%] aspect-square w-[16%] rounded-full bg-oak" />
            <span className="absolute -bottom-[30%] left-[-10%] h-[80%] w-[70%] rotate-[38deg] rounded-[10px] bg-forest-2" />
            <span className="absolute -bottom-[40%] right-[-12%] h-[80%] w-[70%] -rotate-[34deg] rounded-[10px] bg-forest" />
          </motion.div>
          {/* karty */}
          <motion.div className="absolute inset-x-[6%] top-[66%] grid h-[27%] grid-cols-3 gap-[3%]" initial={false} animate={st('cards')} variants={{ out: {}, in: { transition: { staggerChildren: 0.1 } } }}>
            {[0, 1, 2].map((i) => (
              <motion.div key={i} variants={pop} className="relative overflow-hidden rounded-[5px] bg-[#f6f2ea] ring-1 ring-black/5">
                <motion.span
                  className="absolute inset-x-0 top-0 h-[55%] origin-top"
                  initial={false}
                  animate={{ scaleY: has('cardImgs') ? 1 : 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  style={{ backgroundColor: ['#E6D3B8', '#2B5141', '#A0713F'][i] }}
                />
                <span className="absolute bottom-[26%] left-[10%] h-[7%] w-[60%] rounded-full bg-forest/50" />
                <span className="absolute bottom-[12%] left-[10%] h-[6%] w-[40%] rounded-full bg-forest/20" />
              </motion.div>
            ))}
          </motion.div>
          {/* hotovo */}
          <motion.div
            className="absolute bottom-[4%] right-[4%] flex items-center gap-1.5 rounded-full bg-forest px-[1.6%] py-[0.8%] font-display font-semibold text-paper shadow-lg"
            style={{ fontSize: 'clamp(8px, 1.3vw, 13px)' }}
            initial={false}
            animate={has('done') ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 12, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 360, damping: 24 }}
          >
            <svg viewBox="0 0 16 16" className="size-[1.1em]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m3.5 8.5 3 3 6-7" />
            </svg>
            {doneLabel}
          </motion.div>

          {/* kurzory – obal má rozmer obrazovky, takže posun v % = % obrazovky */}
          {!reduce &&
            (Object.keys(CURSORS) as CursorId[]).map((id) => (
              <motion.div
                key={id}
                className="pointer-events-none absolute inset-0"
                initial={false}
                animate={{ x: `${pos[id].x}%`, y: `${pos[id].y}%` }}
                transition={{
                  x: { duration: 0.75, ease: [0.45, 0, 0.2, 1] },
                  y: { duration: 0.75, ease: [0.3, 0.1, 0.25, 1] },
                }}
              >
                <CursorGlyph label={CURSORS[id].label} color={CURSORS[id].color} pressed={pressed.has(id)} size={small ? 'sm' : 'md'} />
              </motion.div>
            ))}
        </div>
      </div>
      {/* stojan */}
      <div aria-hidden="true" className="mx-auto h-[clamp(18px,4vw,44px)] w-[16%] bg-forest-ink" />
      <div aria-hidden="true" className="mx-auto h-[clamp(5px,0.9vw,10px)] w-[34%] rounded-t-[4px] rounded-b-[10px] bg-forest-ink" />
    </figure>
  )
}
