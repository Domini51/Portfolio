import { CalendarClock, Clapperboard, Radio, Scissors, Send } from 'lucide-react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { isLaunched, viceCity } from '../../data/projects'
import { useLang } from '../../i18n/LanguageProvider'
import { ui } from '../../i18n/strings'
import { BrandIcon } from '../ui/BrandIcon'
import { StatusChip, Tag } from '../ui/Button'
import { EASE, Reveal, Stagger, StaggerItem } from '../ui/Reveal'

const STEP_ICONS = [Radio, Clapperboard, Scissors, CalendarClock, Send]

/** Linka stream → moment → strih → plán → zverejnenie. Aktívny krok sa posúva sám. */
function Pipeline() {
  const { t } = useLang()
  const reduce = useReducedMotion()
  const ref = useRef<HTMLOListElement>(null)
  const inView = useInView(ref, { amount: 0.4 })
  const [active, setActive] = useState(0)
  const steps = viceCity.pipeline

  useEffect(() => {
    if (!inView || reduce) return
    const id = setInterval(() => setActive((a) => (a + 1) % (steps.length + 1)), 1100)
    return () => clearInterval(id)
  }, [inView, reduce, steps.length])

  const progress = reduce ? 1 : Math.min(active, steps.length - 1) / (steps.length - 1)

  return (
    <ol ref={ref} className="relative grid gap-4 md:grid-cols-5 md:gap-3">
      {/* spojnica */}
      <span className="absolute bottom-6 left-[1.6rem] top-6 w-px bg-forest/15 md:bottom-auto md:left-[10%] md:right-[10%] md:top-[1.6rem] md:h-px md:w-auto" aria-hidden="true" />
      <motion.span
        className="absolute left-[1.6rem] top-6 h-[calc(100%-3rem)] w-px origin-top bg-oak md:hidden"
        aria-hidden="true"
        initial={false}
        animate={{ scaleY: progress }}
        transition={{ duration: 0.8, ease: EASE }}
      />
      <motion.span
        className="absolute left-[10%] top-[1.6rem] hidden h-px w-[80%] origin-left bg-oak md:block"
        aria-hidden="true"
        initial={false}
        animate={{ scaleX: progress }}
        transition={{ duration: 0.8, ease: EASE }}
      />
      {steps.map((step, i) => {
        const Icon = STEP_ICONS[i] ?? Send
        const on = reduce || i <= active
        return (
          <li key={step.id} className="relative flex items-center gap-4 md:flex-col md:text-center">
            <motion.span
              className="relative z-10 grid size-[3.2rem] shrink-0 place-items-center rounded-full ring-1 ring-inset ring-forest/20"
              initial={false}
              animate={{
                backgroundColor: on ? '#1E3B2F' : '#F3EDE2',
                color: on ? '#F3EDE2' : '#1E3B2F',
                scale: i === active && !reduce ? 1.12 : 1,
              }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <Icon className="size-5" aria-hidden="true" strokeWidth={1.8} />
            </motion.span>
            <div>
              <p className="font-display text-[1.05rem] font-semibold leading-tight">{t(step.title)}</p>
              <p className="mt-1 text-[0.9rem] leading-snug text-forest/75">{t(step.text)}</p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}

/** Mockup telefónu s klipom na výšku. */
function PhoneMock() {
  const { t } = useLang()
  return (
    <div className="relative mx-auto w-[min(100%,15rem)]">
      <motion.div
        className="aspect-[9/19] rounded-[2.4rem] bg-forest-ink p-2.5 shadow-[0_40px_70px_-35px_rgb(22_41_31/0.8)]"
        initial={{ rotate: -4, y: 20, opacity: 0 }}
        whileInView={{ rotate: -2, y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: EASE }}
      >
        {/* [DOPLNIŤ: ukážka klipu] – po spustení sem môže ísť video alebo screenshot klipu */}
        <div className="relative size-full overflow-hidden rounded-[1.9rem] bg-forest-2">
                    <span className="absolute left-1/2 top-2 h-1.5 w-14 -translate-x-1/2 rounded-full bg-forest-ink" aria-hidden="true" />
          <div className="absolute inset-x-4 top-[38%] text-center">
            <p className="font-display text-[0.95rem] font-semibold text-cream-on-forest/85">{t(ui.vcm.clipSoon)}</p>
          </div>
          {/* titulky klipu */}
          <div className="absolute inset-x-4 bottom-[22%] space-y-1.5" aria-hidden="true">
            {[78, 56].map((w, i) => (
              <motion.span
                key={w}
                className="mx-auto block h-2.5 origin-center rounded-full bg-oak-light"
                style={{ width: `${w}%` }}
                animate={{ scaleX: [0.2, 1, 1, 0.2], opacity: [0, 1, 1, 0] }}
                transition={{ duration: 2.6, repeat: Infinity, delay: i * 0.25, times: [0, 0.2, 0.8, 1] }}
              />
            ))}
          </div>
          {/* priebeh */}
          <div className="absolute inset-x-4 bottom-[10%] h-1 overflow-hidden rounded-full bg-cream-on-forest/20" aria-hidden="true">
            <motion.span
              className="block h-full origin-left bg-cream-on-forest"
              animate={{ scaleX: [0, 1] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'linear' }}
            />
          </div>
          <div className="absolute bottom-[26%] right-3 flex flex-col gap-3" aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <span key={i} className="size-7 rounded-full bg-cream-on-forest/15" />
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default function ViceCityDetail() {
  const { t } = useLang()
  const launched = isLaunched()

  return (
    <>
      <div className="mt-6 grid items-center gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div>
          <motion.div className="mb-6 flex flex-wrap items-center gap-3" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE, delay: 0.35 }}>
            <StatusChip status={launched ? 'done' : 'progress'}>
              {launched ? (t({ sk: 'Beží od 19. 11. 2026', en: 'Live since 19 Nov 2026' })) : t({ sk: 'Spúšťa sa s vydaním GTA 6 – 19. 11. 2026', en: 'Launches with GTA 6 – 19 Nov 2026' })}
            </StatusChip>
          </motion.div>
          <motion.p
            className="measure text-step-1 leading-[1.55] text-forest/90"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.4 }}
          >
            {t(viceCity.intro)}
          </motion.p>

          <Stagger as="dl" className="mt-10 grid grid-cols-3 gap-4" delay={0.5}>
            {viceCity.facts.map((f) => (
              <StaggerItem key={f.value} className="border-t border-forest/20 pt-4">
                <dt className="sr-only">{t(f.label)}</dt>
                <dd className="font-display text-step-3 font-bold tracking-[-0.03em]">{f.value}</dd>
                <dd className="mt-1 text-[0.88rem] leading-snug text-forest/80">{t(f.label)}</dd>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
        <PhoneMock />
      </div>

      <Reveal className="mt-20">
        <h3 className="mb-8 font-display text-step-3 font-bold tracking-[-0.03em]">{t(ui.vcm.pipelineTitle)}</h3>
        <Pipeline />
      </Reveal>

      <div className="mt-20 grid gap-10 md:grid-cols-2">
        <Reveal>
          <h3 className="font-display text-step-2 font-bold tracking-[-0.025em]">{t(ui.vcm.channels)}</h3>
          <ul className="mt-5 grid gap-2">
            {viceCity.channels.map((c) => (
              <li key={c.id}>
                {c.url ? (
                  <a
                    href={c.url}
                    target="_blank" rel="noopener noreferrer"
                    className="group flex min-h-14 items-center gap-4 rounded-xl bg-paper/60 px-4 ring-1 ring-inset ring-forest/10 transition-[transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-paper"
                  >
                    <BrandIcon name={c.id} className="size-5 transition-transform duration-300 group-hover:scale-110" />
                    <span className="font-display font-semibold">{c.name}</span>
                    <span className="ml-auto truncate text-[0.92rem] text-forest/75">{c.handle}</span>
                  </a>
                ) : (
                  <span className="flex min-h-14 items-center gap-4 rounded-xl px-4 border border-dashed border-forest/30 text-forest/75">
                    <BrandIcon name={c.id} className="size-5" />
                    <span className="font-display font-semibold">{c.name}</span>
                    <span className="ml-auto text-[0.92rem]">{t(ui.vcm.soon)}</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <h3 className="font-display text-step-2 font-bold tracking-[-0.025em]">{t(ui.projects.tech)}</h3>
          <ul className="mt-5 flex flex-wrap gap-2">
            {viceCity.tech.map((tech) => (
              <li key={tech}>
                <Tag>{tech}</Tag>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </>
  )
}
