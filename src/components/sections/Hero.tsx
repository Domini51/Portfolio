import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { timeline } from '../../data/timeline'
import { useLang } from '../../i18n/LanguageProvider'
import { ui } from '../../i18n/strings'
import { ButtonLink, StatusChip } from '../ui/Button'
import { EASE } from '../ui/Reveal'

const nowItems = timeline.filter((i) => i.showInHero)

function Letters({ word, delay, className }: { word: string; delay: number; className?: string }) {
  return (
    <span className={`block overflow-hidden pb-[0.06em] ${className ?? ''}`}>
      {[...word].map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block"
          variants={{
            hidden: { y: '110%', rotate: 6 },
            show: { y: '0%', rotate: 0, transition: { duration: 0.8, ease: EASE, delay: delay + i * 0.035 } },
          }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  )
}

function NowBuilding({ ready }: { ready: boolean }) {
  const { t } = useLang()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (!ready || paused || nowItems.length < 2) return
    const id = setInterval(() => setIndex((i) => (i + 1) % nowItems.length), 3200)
    return () => clearInterval(id)
  }, [ready, paused])

  const item = nowItems[index]
  if (!item) return null

  return (
    <motion.aside
      aria-labelledby="now-title"
      className="relative w-full max-w-sm overflow-hidden rounded-[var(--radius-l)] bg-paper-2 p-6 ring-1 ring-inset ring-forest/10"
      variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE, delay: 0.75 } } }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="flex items-center justify-between gap-3">
        <h2 id="now-title" className="font-display text-[1rem] font-semibold tracking-[-0.01em] text-moss">
          {t(ui.hero.nowTitle)}
        </h2>
        <div className="flex gap-1.5" aria-hidden="true">
          {nowItems.map((n, i) => (
            <span
              key={n.id}
              className={`h-1.5 w-5 origin-left rounded-full transition-[transform,background-color] duration-500 ${i === index ? 'scale-x-100 bg-oak' : 'scale-x-[0.3] bg-forest/20'}`}
            />
          ))}
        </div>
      </div>

      <div className="relative mt-5 min-h-[7.5rem]" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <StatusChip status={item.status}>{t(ui.building.status[item.status])}</StatusChip>
            <p className="mt-3 font-display text-step-1 font-semibold leading-tight tracking-[-0.015em]">{t(item.title)}</p>
            {item.text && <p className="mt-2 text-[0.95rem] leading-relaxed text-moss">{t(item.text)}</p>}
          </motion.div>
        </AnimatePresence>
      </div>

      <a
        href="#co-staviam"
        className="link-draw mt-5 inline-flex min-h-11 items-center font-display text-[0.95rem] font-semibold text-oak-ink"
      >
        {t(ui.hero.nowLink)}
      </a>
    </motion.aside>
  )
}

export function Hero({ ready }: { ready: boolean }) {
  const { t } = useLang()

  return (
    <motion.section
      id="top"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] items-center pb-16 pt-[calc(var(--header-h)+3rem)] lg:pb-20"
      initial="hidden"
      animate={ready ? 'show' : 'hidden'}
    >
      {/* Pomocné „rysovacie“ čiary – stránka ako rozpracovaný návrh */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <motion.span
          className="absolute left-0 right-0 top-[calc(var(--header-h)+1.5rem)] h-px origin-left bg-oak/30"
          variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1.4, ease: EASE, delay: 0.1 } } }}
        />
        <motion.span
          className="absolute bottom-10 left-[calc(var(--gutter)*0.45)] top-0 w-px origin-top bg-oak/30"
          variants={{ hidden: { scaleY: 0 }, show: { scaleY: 1, transition: { duration: 1.4, ease: EASE, delay: 0.25 } } }}
        />
        <motion.span
          className="absolute bottom-10 left-0 right-0 h-px origin-right bg-forest/10"
          variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1.6, ease: EASE, delay: 0.4 } } }}
        />
      </div>

      <div className="wrap relative grid items-end gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
        <div>
          <h1
            id="hero-title"
            className="font-display text-step-5 font-bold leading-[0.9] tracking-[-0.045em] text-forest"
            aria-label="Dominik Škorvánek"
          >
            <Letters word="Dominik" delay={0.05} />
            <Letters word="Škorvánek" delay={0.2} className="font-extrabold [font-stretch:78%]" />
          </h1>

          {/* LCP prvok – je viditeľný hneď, animuje sa len posunom */}
          <motion.p
            className="measure mt-8 text-step-1 leading-[1.55] text-forest/90"
            variants={{ hidden: { y: 14 }, show: { y: 0, transition: { duration: 0.8, ease: EASE, delay: 0.3 } } }}
          >
            {t(ui.hero.lead)}
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4"
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE, delay: 0.68 } } }}
          >
            <ButtonLink href="#kontakt">{t(ui.hero.cta)}</ButtonLink>
            <a href="#projekty" className="link-draw inline-flex min-h-11 items-center font-display font-semibold">
              {t(ui.hero.secondary)}
            </a>
          </motion.div>
        </div>

        <NowBuilding ready={ready} />
      </div>
    </motion.section>
  )
}
