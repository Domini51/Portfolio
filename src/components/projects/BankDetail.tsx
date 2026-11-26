import { ChartPie, Presentation, ReceiptText, ShieldCheck, Sparkles, SunMoon, TrendingUp, Trophy, UserRound, Video } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { useState } from 'react'
import { bank } from '../../data/projects'
import { useLang } from '../../i18n/LanguageProvider'
import { ui } from '../../i18n/strings'
import { BrandIcon } from '../ui/BrandIcon'
import { Tag } from '../ui/Button'
import { EASE, Reveal, Stagger, StaggerItem } from '../ui/Reveal'

const ICONS = {
  auth: ShieldCheck,
  budget: ChartPie,
  invest: TrendingUp,
  account: UserRound,
  history: ReceiptText,
  ai: Sparkles,
  ui: SunMoon,
} satisfies Record<(typeof bank.features)[number]['icon'], typeof ChartPie>

/** Okno aplikácie s panelmi – ku každému panelu sa dá doplniť screenshot v projects.ts. */
function Screens() {
  const { t } = useLang()
  const [active, setActive] = useState(0)
  const screen = bank.screens[active]!

  return (
    <div className="overflow-hidden rounded-[var(--radius-m)] bg-paper shadow-[var(--shadow-lift)] ring-1 ring-forest/10">
      <div className="grid grid-cols-[minmax(0,1fr)] md:grid-cols-[13rem_minmax(0,1fr)]">
        <div className="bg-forest p-3 text-cream-on-forest on-forest md:p-4">
          <p className="px-2 pb-2 font-display text-[0.8rem] font-semibold text-cream-on-forest/70">{t(ui.bank.screensPick)}</p>
          <ul className="flex gap-1 overflow-x-auto md:flex-col md:overflow-visible">
            {bank.screens.map((s, i) => (
              <li key={s.id} className="shrink-0">
                <button
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                  className={`relative min-h-11 w-full whitespace-nowrap rounded-lg px-3 text-left font-display text-[0.92rem] font-semibold transition-colors ${
                    i === active ? 'text-forest' : 'text-cream-on-forest/85 hover:bg-cream-on-forest/10'
                  }`}
                >
                  {i === active && (
                    <m.span layoutId="bank-screen-active" className="absolute inset-0 -z-0 rounded-lg bg-cream-on-forest" transition={{ duration: 0.35, ease: EASE }} />
                  )}
                  <span className="relative">{t(s.label)}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative aspect-[16/10] bg-[repeating-linear-gradient(135deg,transparent_0_14px,rgb(30_59_47/0.035)_14px_15px)]">
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={screen.id}
              className="absolute inset-0 grid place-items-center"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              {screen.image ? (
                <img src={screen.image} alt={t(screen.label)} width={1600} height={1000} loading="lazy" decoding="async" className="size-full object-cover object-top" />
              ) : (
                // [DOPLNIŤ: screenshoty Investičnej banky] – ulož do /public/projects/ a vyplň `image` v bank.screens
                <div className="px-4 text-center">
                  <p className="font-display text-step-2 font-bold tracking-[-0.03em] text-forest/80">{t(screen.label)}</p>
                  <p className="mt-1 font-display text-[0.85rem] font-medium text-moss">{t(ui.bank.screenSoon)}</p>
                </div>
              )}
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

function VideoBlock() {
  const { t } = useLang()
  if (bank.video) {
    return (
      <video className="aspect-video w-full rounded-[var(--radius-m)] bg-forest-ink" controls preload="metadata" playsInline>
        <source src={bank.video} type="video/mp4" />
      </video>
    )
  }
  return (
    // [DOPLNIŤ: video Investičnej banky] – ulož do /public/projects/ a vyplň `bank.video` v projects.ts
    <div className="grid aspect-video w-full place-items-center rounded-[var(--radius-m)] bg-forest text-cream-on-forest ring-1 ring-inset ring-forest/10">
      <div className="text-center">
        <Video className="mx-auto size-8 text-cream-on-forest/60" strokeWidth={1.5} aria-hidden="true" />
        <p className="mt-3 font-display text-[0.9rem] font-semibold text-cream-on-forest/85">{t(ui.bank.videoSoon)}</p>
      </div>
    </div>
  )
}

export default function BankDetail() {
  const { t } = useLang()
  return (
    <>
      <m.p
        className="measure mt-5 text-step-1 leading-[1.55] text-forest/90"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE, delay: 0.4 }}
      >
        {t(bank.intro)}
      </m.p>

      <m.div
        className="mt-10 grid gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-center"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE, delay: 0.5 }}
      >
        <div className="flex items-start gap-4 rounded-[var(--radius-m)] bg-forest p-5 text-cream-on-forest on-forest sm:p-6">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-oak-light/15 text-oak-light">
            <Trophy className="size-5" strokeWidth={1.8} aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-display text-[0.9rem] font-semibold text-cream-on-forest/75">{t(ui.bank.achievementTitle)}</h3>
            <p className="mt-1 font-display text-step-1 font-semibold leading-snug tracking-[-0.015em]">{t(bank.achievement)}</p>
          </div>
        </div>
        {(bank.presentation || bank.repo) && (
          <div className="flex flex-wrap gap-3 self-start md:flex-col md:self-center">
            {bank.presentation && (
              <a
                href={bank.presentation}
                target="_blank" rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-forest px-5 py-3 font-display font-semibold text-paper shadow-[var(--shadow-lift)] transition-transform duration-300 hover:-translate-y-0.5"
              >
                <Presentation className="size-5" strokeWidth={1.8} aria-hidden="true" />
                {t(ui.bank.presentation)}
                <span className="sr-only"> {t(ui.bank.newTab)}</span>
              </a>
            )}
            {bank.repo && (
              <a
                href={bank.repo}
                target="_blank" rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-paper px-5 py-3 font-display font-semibold shadow-[var(--shadow-lift)] ring-1 ring-inset ring-forest/15 transition-transform duration-300 hover:-translate-y-0.5"
              >
                <BrandIcon name="github" className="size-5" />
                {t(ui.bank.repo)}
                <span className="sr-only"> {t(ui.bank.newTab)}</span>
              </a>
            )}
          </div>
        )}
      </m.div>

      <Reveal className="mt-16">
        <h3 className="mb-6 font-display text-step-3 font-bold tracking-[-0.03em]">{t(ui.bank.screensTitle)}</h3>
        <Screens />
      </Reveal>

      <Reveal className="mx-auto mt-16 max-w-4xl">
        <h3 className="mb-5 font-display text-step-3 font-bold tracking-[-0.03em]">{t(ui.bank.videoTitle)}</h3>
        <VideoBlock />
      </Reveal>

      <h3 className="mt-16 font-display text-step-3 font-bold tracking-[-0.03em]">{t(ui.bank.featuresTitle)}</h3>
      <Stagger as="ul" className="mt-8 grid gap-3 md:grid-cols-2" gap={0.06}>
        {bank.features.map((f) => {
          const Icon = ICONS[f.icon]
          return (
            <StaggerItem
              as="li"
              key={f.id}
              className="group flex gap-4 rounded-[var(--radius-m)] bg-paper/70 p-5 ring-1 ring-inset ring-forest/10 transition-[transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-paper"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-forest text-paper transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:rotate-[-8deg] group-hover:scale-105">
                <Icon className="size-5" aria-hidden="true" strokeWidth={1.8} />
              </span>
              <div className="min-w-0">
                <h4 className="font-display text-[1.1rem] font-semibold leading-snug tracking-[-0.01em]">{t(f.title)}</h4>
                <p className="mt-1 text-[0.98rem] leading-relaxed text-forest/85">{t(f.text)}</p>
              </div>
            </StaggerItem>
          )
        })}
      </Stagger>

      <Reveal className="mt-10">
        <h4 className="font-display text-[1.12rem] font-semibold tracking-[-0.01em]">{t(ui.projects.tech)}</h4>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {bank.tech.map((tech) => (
            <li key={tech}>
              <Tag>{tech}</Tag>
            </li>
          ))}
        </ul>
      </Reveal>
    </>
  )
}
