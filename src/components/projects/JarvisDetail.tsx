import { Bell, Code2, Mic, MonitorSmartphone, ShieldCheck, SquareMousePointer, Video } from 'lucide-react'
import { AnimatePresence, m, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { jarvis, type JarvisFeature } from '../../data/projects'
import { useLang } from '../../i18n/LanguageProvider'
import { ui } from '../../i18n/strings'
import { ChatDemo } from '../anim/ChatDemo'
import { JarvisOrb, type OrbState } from '../anim/JarvisOrb'
import { StatusChip } from '../ui/Button'
import { EASE, Reveal, Stagger, StaggerItem } from '../ui/Reveal'

const ICONS: Record<JarvisFeature['icon'], typeof Mic> = {
  voice: Mic,
  tasks: SquareMousePointer,
  screen: MonitorSmartphone,
  code: Code2,
  notify: Bell,
  shield: ShieldCheck,
}

/** Placeholder videa – kým nie je natočené, scenár beží ako titulky. */
function VideoDemo() {
  const { t } = useLang()
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.5 })
  const [line, setLine] = useState(0)

  useEffect(() => {
    if (!inView || reduce) return
    const id = setInterval(() => setLine((l) => (l + 1) % jarvis.videoScript.length), 3400)
    return () => clearInterval(id)
  }, [inView, reduce])

  if (jarvis.video) {
    return (
      <video className="aspect-video w-full rounded-[var(--radius-m)] bg-forest-ink" controls preload="metadata" playsInline>
        <source src={jarvis.video} type="video/mp4" />
      </video>
    )
  }

  const current = jarvis.videoScript[line]!
  return (
    // [DOPLNIŤ: demo video Jarvisa] – ulož do /public/projects/ a vyplň `jarvis.video` v projects.ts
    <div ref={ref} className="relative grid aspect-video w-full place-items-center overflow-hidden rounded-[var(--radius-m)] bg-forest-ink ring-1 ring-inset ring-cream-on-forest/10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgb(230_211_184/0.10),transparent_60%)]" aria-hidden="true" />
      <div className="relative text-center">
        <Video className="mx-auto size-8 text-cream-on-forest/50" strokeWidth={1.5} aria-hidden="true" />
        <p className="mt-3 font-display text-[0.9rem] font-semibold text-cream-on-forest/80">{t(ui.jarvis.videoSoon)}</p>
      </div>
      <div className="absolute inset-x-4 bottom-4 text-center sm:bottom-6" aria-live="polite">
        <AnimatePresence mode="wait">
          <m.p
            key={line}
            className="mx-auto inline-block max-w-xl rounded-lg bg-forest-ink/80 px-3 py-1.5 text-[0.92rem] leading-snug text-cream-on-forest sm:text-[1rem]"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <span className="font-display font-semibold text-oak-light">{current.who === 'me' ? t(ui.jarvis.you) : 'Jarvis'}: </span>
            {t(current.text)}
          </m.p>
        </AnimatePresence>
      </div>
    </div>
  )
}

// najprv funkcie, ktoré už fungujú, potom tie vo vývoji
const features = [...jarvis.features].sort((a, b) => Number(a.inDevelopment) - Number(b.inDevelopment))

export default function JarvisDetail() {
  const { t } = useLang()
  const [pointer, setPointer] = useState(false)
  const [chatState, setChatState] = useState<'thinking' | 'speaking' | null>(null)
  const state: OrbState = pointer ? 'listening' : (chatState ?? 'listening')
  const labels = { listening: t(ui.jarvis.states.listening), thinking: t(ui.jarvis.states.thinking), speaking: t(ui.jarvis.states.speaking) }

  return (
    <>
      <m.p
        className="measure mt-5 text-step-1 leading-[1.55] text-cream-on-forest/90"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE, delay: 0.4 }}
      >
        {t(jarvis.intro)}
      </m.p>

      <div className="mt-12 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
        <m.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, ease: EASE, delay: 0.45 }}>
          <div role="img" aria-label={`${t(ui.jarvis.orbLabel)}: ${labels[state]}`}>
            <JarvisOrb state={state} onPointerActive={setPointer} labels={labels} />
          </div>
          <ul className="mt-4 flex justify-center gap-5" aria-hidden="true">
            {(Object.keys(labels) as OrbState[]).map((s) => (
              <li key={s} className={`flex items-center gap-2 font-display text-[0.85rem] font-medium transition-opacity duration-300 ${s === state ? 'opacity-100' : 'opacity-45'}`}>
                <span className={`size-1.5 rounded-full ${s === state ? 'bg-oak-light' : 'bg-cream-on-forest/50'}`} />
                {labels[s]}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-center text-[0.88rem] text-cream-on-forest/70">
            <span className="pointer-coarse:hidden">{t(ui.jarvis.orbHint)}</span>
            <span className="hidden pointer-coarse:inline">{t(ui.jarvis.orbHintTouch)}</span>
          </p>
        </m.div>

        <Reveal delay={0.55}>
          <h3 className="mb-4 font-display text-step-1 font-bold tracking-[-0.02em]">{t(ui.jarvis.chatTitle)}</h3>
          <ChatDemo onSpeaking={setChatState} />
          <p className="mt-3 text-[0.85rem] text-cream-on-forest/70">{t(ui.jarvis.chatNote)}</p>
        </Reveal>
      </div>

      <Reveal className="mx-auto mt-20 max-w-4xl">
        <h3 className="mb-5 font-display text-step-3 font-bold tracking-[-0.03em]">{t(ui.jarvis.videoTitle)}</h3>
        <VideoDemo />
      </Reveal>

      <h3 className="mt-16 font-display text-step-3 font-bold tracking-[-0.03em]">{t(ui.jarvis.featuresTitle)}</h3>
      <Stagger as="ul" className="mt-8 grid gap-3 md:grid-cols-2" gap={0.06}>
        {features.map((f, i) => {
          const Icon = ICONS[f.icon]
          // pri nepárnom počte sa posledná karta roztiahne na celú šírku
          const wide = features.length % 2 === 1 && i === features.length - 1
          return (
            <StaggerItem
              as="li"
              key={f.id}
              className={`group flex items-center gap-4 rounded-[var(--radius-m)] bg-cream-on-forest/[0.06] p-4 ring-1 ring-inset ring-cream-on-forest/10 transition-[transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-cream-on-forest/[0.1] sm:p-5 ${wide ? 'md:col-span-2' : ''}`}
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-oak-light/15 text-oak-light transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:rotate-[-8deg] group-hover:scale-110">
                <Icon className="size-5" aria-hidden="true" strokeWidth={1.8} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-display text-[1.05rem] font-semibold leading-snug tracking-[-0.01em]">{t(f.text)}</p>
                <div className="mt-1.5">
                  <StatusChip status={f.inDevelopment ? 'progress' : 'done'} onDark>
                    {t(f.inDevelopment ? ui.projects.inDevelopment : ui.projects.works)}
                  </StatusChip>
                </div>
              </div>
            </StaggerItem>
          )
        })}
      </Stagger>

      <Reveal className="mt-3 rounded-[var(--radius-m)] p-5 ring-1 ring-inset ring-cream-on-forest/20 sm:p-6">
        <h4 className="font-display text-[1.12rem] font-semibold tracking-[-0.01em]">{t(ui.projects.tech)}</h4>
        <ul className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2">
          {jarvis.tech.map((item) => (
            <li key={item.sk} className="flex items-baseline gap-2.5 text-[0.95rem] leading-snug text-cream-on-forest/85">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-oak-light" aria-hidden="true" />
              {t(item)}
            </li>
          ))}
        </ul>
      </Reveal>

      <h3 className="mt-20 font-display text-step-3 font-bold tracking-[-0.03em]">{t(ui.jarvis.nextTitle)}</h3>
      <p className="mt-3 text-cream-on-forest/80">{t(ui.jarvis.nextIntro)}</p>
      <Stagger as="ul" className="relative mt-8 grid gap-3 md:grid-cols-2" gap={0.08}>
        {jarvis.next.map((n, i) => (
          <StaggerItem
            as="li"
            key={n.id}
            className="flex gap-4 rounded-[var(--radius-m)] p-5 ring-1 ring-inset ring-cream-on-forest/20 sm:p-6"
          >
            <span className="w-10 shrink-0 font-display text-step-2 font-bold leading-none tracking-[-0.03em] text-oak-light" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className="min-w-0">
              <StatusChip status={n.status} onDark>
                {t(ui.building.status[n.status])}
              </StatusChip>
              <h4 className="mt-2 font-display text-[1.12rem] font-semibold leading-snug tracking-[-0.01em]">{t(n.title)}</h4>
              <p className="mt-1 text-[0.95rem] leading-relaxed text-cream-on-forest/80">{t(n.text)}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </>
  )
}
