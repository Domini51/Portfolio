import { Cpu } from 'lucide-react'
import { AnimatePresence, m, useScroll, useSpring } from 'motion/react'
import { useId, useRef, useState } from 'react'
import { timeline, type TimelineItem } from '../../data/timeline'
import { useLang } from '../../i18n/LanguageProvider'
import { ui } from '../../i18n/strings'
import { StatusChip } from '../ui/Button'
import { AnimatedHeading, EASE, Reveal } from '../ui/Reveal'

const done = timeline.filter((i) => i.status === 'done')
const future = timeline.filter((i) => i.status !== 'done')

function Specs({ item }: { item: TimelineItem }) {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const id = useId()
  if (!item.specs) return null
  return (
    <div className="mt-4">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-paper px-4 font-display text-[0.92rem] font-semibold shadow-[0_1px_0_rgb(30_59_47/0.06)] ring-1 ring-inset ring-oak/45 transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:ring-oak"
      >
        <Cpu className="size-4 text-oak-ink" strokeWidth={1.9} aria-hidden="true" />
        {t(open ? ui.building.specsClose : ui.building.specsOpen)}
        <m.svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.35, ease: EASE }} aria-hidden="true">
          <path d="m4 6 4 4 4-4" />
        </m.svg>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <m.div
            id={id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="grid gap-6 pt-5 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
              <dl className="divide-y divide-forest/10 rounded-[var(--radius-m)] bg-paper px-4 ring-1 ring-inset ring-forest/10">
                {item.specs.map((s, i) => (
                  <m.div
                    key={s.label.sk}
                    className="grid gap-1 py-3 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-4"
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, ease: EASE, delay: 0.05 * i + 0.1 }}
                  >
                    <dt className="font-display text-[0.88rem] font-semibold text-moss">{t(s.label)}</dt>
                    <dd className="text-[0.95rem] leading-snug">{t(s.value)}</dd>
                  </m.div>
                ))}
              </dl>
              {item.runs && (
                <div>
                  <p className="font-display text-[0.95rem] font-semibold">{t(ui.building.runs)}</p>
                  <ul className="mt-3 space-y-2">
                    {item.runs.map((r, i) => (
                      <m.li
                        key={r.sk}
                        className="flex items-baseline gap-3 text-[0.95rem]"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.25 + 0.07 * i }}
                      >
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-oak" aria-hidden="true" />
                        {t(r)}
                      </m.li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function Entry({ item, index }: { item: TimelineItem; index: number }) {
  const { t } = useLang()
  const dot =
    item.status === 'done'
      ? 'bg-forest ring-paper'
      : item.status === 'progress'
        ? 'bg-oak ring-paper'
        : 'bg-paper ring-paper outline outline-1 outline-forest/40'
  return (
    <m.li
      className="relative grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-4 pb-10 sm:grid-cols-[5.5rem_2.25rem_minmax(0,1fr)] sm:gap-x-6"
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.65, ease: EASE, delay: (index % 3) * 0.05 }}
    >
      <span className="hidden pt-1 text-right font-display text-[1.05rem] font-semibold text-oak-ink sm:block">{item.year ?? ''}</span>
      <span className="relative flex justify-center pt-1.5" aria-hidden="true">
        <m.span
          className={`relative z-10 block size-3.5 rounded-full ring-4 ${dot}`}
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 18, delay: 0.15 }}
        />
        {item.status === 'progress' && (
          <span className="absolute top-1.5 z-0 block size-3.5 rounded-full bg-oak/40 [animation:ripple_2.2s_ease-out_infinite]" />
        )}
      </span>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          {item.year && <span className="font-display text-[0.9rem] font-semibold text-oak-ink sm:hidden">{item.year}</span>}
          <StatusChip status={item.status} dot={false}>{t(ui.building.status[item.status])}</StatusChip>
        </div>
        <h3 className="mt-2 font-display text-step-1 font-semibold leading-snug tracking-[-0.015em]">{t(item.title)}</h3>
        {item.text && <p className="measure mt-1.5 leading-relaxed text-moss">{t(item.text)}</p>}
        {item.link && (
          <a
            href={item.link}
            className="group mt-2 inline-flex min-h-11 items-center gap-1.5 font-display text-[0.92rem] font-semibold text-oak-ink"
          >
            <span className="link-draw">{t(ui.projects.seeProject)}</span>
            <span className="sr-only">: {t(item.title)}</span>
            <svg viewBox="0 0 16 16" className="size-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
        )}
        <Specs item={item} />
      </div>
    </m.li>
  )
}

const COUNTS = (['done', 'progress', 'planned'] as const).map((status) => ({
  status,
  count: timeline.filter((i) => i.status === status).length,
}))

/** Bočný prehľad – koľko je hotové, rozpracované a plánované (len na širokých obrazovkách). */
function Summary() {
  const { t } = useLang()
  return (
    <aside className="hidden lg:block" aria-hidden="true">
      <div className="sticky top-28 rounded-[var(--radius-l)] bg-paper-2 p-6 ring-1 ring-inset ring-forest/10">
        <ul className="space-y-5">
          {COUNTS.map(({ status, count }, i) => (
            <m.li
              key={status}
              className="flex items-end justify-between gap-4 border-b border-forest/10 pb-4 last:border-0 last:pb-0"
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.1 * i }}
            >
              <StatusChip status={status}>{t(ui.building.status[status])}</StatusChip>
              <span className="font-display text-step-3 font-bold leading-none tracking-[-0.03em]">{count}</span>
            </m.li>
          ))}
        </ul>
      </div>
    </aside>
  )
}

export function Building() {
  const { t } = useLang()
  const listRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 60%'] })
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  return (
    <section id="co-staviam" aria-labelledby="building-title" className="relative py-24 sm:py-32">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-end">
          <AnimatedHeading id="building-title" text={t(ui.building.title)} className="text-step-4 font-bold tracking-[-0.035em]" />
          <Reveal delay={0.15}>
            <p className="measure text-moss md:justify-self-end">{t(ui.building.intro)}</p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-16">
        <div ref={listRef} className="relative max-w-4xl">
          {/* os – kreslí sa pri scrollovaní */}
          <span className="absolute bottom-0 left-[1.125rem] top-2 w-px bg-forest/12 sm:left-[calc(5.5rem+1.5rem+1.125rem)]" aria-hidden="true" />
          <m.span
            className="absolute bottom-0 left-[1.125rem] top-2 w-px origin-top bg-oak sm:left-[calc(5.5rem+1.5rem+1.125rem)]"
            style={{ scaleY: line }}
            aria-hidden="true"
          />

          <ol>
            {done.map((item, i) => (
              <Entry key={item.id} item={item} index={i} />
            ))}
          </ol>

          {/* značka Dnes */}
          <m.div
            className="relative grid grid-cols-[2.25rem_minmax(0,1fr)] items-center gap-x-4 pb-10 sm:grid-cols-[5.5rem_2.25rem_minmax(0,1fr)] sm:gap-x-6"
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <span className="hidden sm:block" />
            <span className="relative flex justify-center" aria-hidden="true">
              <span className="relative z-10 grid size-9 place-items-center rounded-full bg-forest">
                <span className="size-2.5 rounded-full bg-oak-light [animation:pulse-dot_1.6s_ease-in-out_infinite]" />
              </span>
              <span className="absolute inset-0 m-auto size-9 rounded-full bg-forest/30 [animation:ripple_2s_ease-out_infinite]" />
            </span>
            <p className="font-display text-step-2 font-bold tracking-[-0.025em]">{t(ui.building.today)}</p>
          </m.div>

          <ol>
            {future.map((item, i) => (
              <Entry key={item.id} item={item} index={i} />
            ))}
          </ol>
        </div>
        <Summary />
        </div>
      </div>
    </section>
  )
}
