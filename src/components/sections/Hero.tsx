import { m, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react'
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
        <m.span
          key={i}
          className="inline-block"
          variants={{
            hidden: { y: '110%', rotate: 6 },
            show: { y: '0%', rotate: 0, transition: { duration: 0.8, ease: EASE, delay: delay + i * 0.035 } },
          }}
        >
          {ch}
        </m.span>
      ))}
    </span>
  )
}

function NowBuilding({ ready }: { ready: boolean }) {
  const { t } = useLang()
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [hovered, setHovered] = useState(false)
  // pri obmedzenom pohybe sa karta sama nestrieda (dá sa spustiť tlačidlom)
  const [stopped, setStopped] = useState(!!reduce)

  useEffect(() => {
    if (!ready || hovered || stopped || nowItems.length < 2) return
    const id = setInterval(() => setIndex((i) => (i + 1) % nowItems.length), 3200)
    return () => clearInterval(id)
  }, [ready, hovered, stopped])

  if (nowItems.length === 0) return null

  return (
    <m.aside
      aria-labelledby="now-title"
      className="relative w-full max-w-sm overflow-hidden rounded-[var(--radius-l)] bg-paper-2 p-6 ring-1 ring-inset ring-forest/10"
      variants={{ hidden: { y: 24 }, show: { y: 0, transition: { duration: 0.8, ease: EASE, delay: 0.45 } } }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      <div className="flex items-center justify-between gap-3">
        <h2 id="now-title" className="font-display text-[1rem] font-semibold tracking-[-0.01em] text-moss">
          {t(ui.hero.nowTitle)}
        </h2>
        <div className="flex items-center gap-1">
          {nowItems.map((n, i) => (
            <button
              key={n.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={t(n.title)}
              aria-current={i === index ? 'true' : undefined}
              className="group grid size-7 place-items-center rounded-full"
            >
              <span
                className={`block size-2 rounded-full transition-[transform,background-color] duration-500 ${i === index ? 'scale-125 bg-oak' : 'bg-forest/25 group-hover:bg-forest/50'}`}
              />
            </button>
          ))}
          <button
            type="button"
            onClick={() => setStopped((v) => !v)}
            aria-label={t(stopped ? ui.hero.nowPlay : ui.hero.nowPause)}
            className="ml-1 grid size-8 place-items-center rounded-full ring-1 ring-inset ring-forest/15 transition-colors hover:bg-paper"
          >
            {stopped ? (
              <svg viewBox="0 0 16 16" className="size-3" fill="currentColor" aria-hidden="true"><path d="M5 3.5v9l7-4.5-7-4.5Z" /></svg>
            ) : (
              <svg viewBox="0 0 16 16" className="size-3" fill="currentColor" aria-hidden="true"><path d="M4.5 3.5h2.5v9H4.5zM9 3.5h2.5v9H9z" /></svg>
            )}
          </button>
        </div>
      </div>

      {/* všetky položky sú v jednej bunke mriežky → karta má vždy výšku najdlhšej a obsah pod ňou neposkakuje */}
      <div className="mt-5 grid">
        {nowItems.map((n, i) => {
          const active = i === index
          return (
            <m.div
              key={n.id}
              className="[grid-area:1/1]"
              aria-hidden={!active}
              initial={false}
              animate={
                active
                  ? { opacity: 1, y: 0, filter: 'blur(0px)', visibility: 'visible' }
                  : { opacity: 0, y: -10, filter: 'blur(4px)', transitionEnd: { visibility: 'hidden' } }
              }
              transition={{ duration: 0.45, ease: EASE, delay: active ? 0.2 : 0 }}
            >
              <StatusChip status={n.status}>{t(ui.building.status[n.status])}</StatusChip>
              <p className="mt-3 font-display text-step-1 font-semibold leading-tight tracking-[-0.015em]">{t(n.title)}</p>
              {n.text && <p className="mt-2 text-[0.95rem] leading-relaxed text-moss">{t(n.text)}</p>}
            </m.div>
          )
        })}
      </div>

      <a
        href="#co-staviam"
        className="link-draw mt-5 inline-flex min-h-11 items-center font-display text-[0.95rem] font-semibold text-oak-ink"
      >
        {t(ui.hero.nowLink)}
      </a>
    </m.aside>
  )
}

/** Nápoveda, že stránka pokračuje – zmizne, keď návštevník začne scrollovať. */
function ScrollCue({ ready }: { ready: boolean }) {
  const { t } = useLang()
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => setHidden(y > 60))

  return (
    <m.a
      href="#projekty"
      className="group absolute bottom-14 left-[max(var(--gutter),calc((100%-76rem)/2))] hidden min-h-11 items-center gap-3 font-display text-[0.92rem] font-semibold text-forest/80 transition-colors hover:text-forest md:inline-flex"
      initial={{ opacity: 0 }}
      animate={{ opacity: ready && !hidden ? 1 : 0 }}
      transition={{ duration: 0.5, delay: ready && !hidden ? 1.2 : 0 }}
      style={{ pointerEvents: hidden ? 'none' : 'auto' }}
      tabIndex={hidden ? -1 : undefined}
    >
      <span className="relative block h-9 w-[1.4rem] rounded-full ring-1 ring-inset ring-forest/35 transition-colors group-hover:ring-forest/70" aria-hidden="true">
        <m.span
          className="absolute left-1/2 top-2 block size-1.5 -translate-x-1/2 rounded-full bg-oak"
          animate={reduce ? undefined : { y: [0, 12, 0], opacity: [1, 0.2, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </span>
      {t(ui.hero.scrollCue)}
    </m.a>
  )
}

export function Hero({ ready }: { ready: boolean }) {
  const { t } = useLang()

  return (
    <m.section
      id="top"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] items-center pb-16 pt-[calc(var(--header-h)+3rem)] md:pb-32"
      initial="hidden"
      animate={ready ? 'show' : 'hidden'}
    >
      {/* Pomocné „rysovacie“ čiary – stránka ako rozpracovaný návrh */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <m.span
          className="absolute left-0 right-0 top-[calc(var(--header-h)+1.5rem)] h-px origin-left bg-oak/30"
          variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1.4, ease: EASE, delay: 0.1 } } }}
        />
        <m.span
          className="absolute bottom-10 left-[calc(var(--gutter)*0.45)] top-0 w-px origin-top bg-oak/30"
          variants={{ hidden: { scaleY: 0 }, show: { scaleY: 1, transition: { duration: 1.4, ease: EASE, delay: 0.25 } } }}
        />
        <m.span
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
          <m.p
            className="measure mt-8 text-step-1 leading-[1.55] text-forest/90"
            variants={{ hidden: { y: 14 }, show: { y: 0, transition: { duration: 0.8, ease: EASE, delay: 0.3 } } }}
          >
            {t(ui.hero.lead)}
          </m.p>

          <m.div
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4"
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE, delay: 0.68 } } }}
          >
            <ButtonLink href="#kontakt">{t(ui.hero.cta)}</ButtonLink>
            <a href="#projekty" className="link-draw inline-flex min-h-11 items-center font-display font-semibold">
              {t(ui.hero.secondary)}
            </a>
          </m.div>
        </div>

        <NowBuilding ready={ready} />
      </div>
      <ScrollCue ready={ready} />
    </m.section>
  )
}
