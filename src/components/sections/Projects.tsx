import { m } from 'motion/react'
import { useEffect, useState } from 'react'
import { isLaunched, projectCards, viceCity, type ProjectCardData, type ProjectSlug } from '../../data/projects'
import { useLang } from '../../i18n/LanguageProvider'
import { ui } from '../../i18n/strings'
import { JarvisVisual, ViceCityVisual, WebVisual } from '../projects/CardVisuals'
import { AnimatedHeading, EASE, Reveal } from '../ui/Reveal'

const TONES: Record<ProjectCardData['tone'], { bg: string; text: string; sub: string; tag: string; onDark: boolean }> = {
  paper: { bg: '#E9E1D2', text: 'text-forest', sub: 'text-moss', tag: 'bg-paper text-forest ring-forest/10', onDark: false },
  forest: { bg: '#1E3B2F', text: 'text-cream-on-forest', sub: 'text-cream-on-forest/80', tag: 'bg-cream-on-forest/10 text-cream-on-forest ring-cream-on-forest/20', onDark: true },
  oak: { bg: '#E6D3B8', text: 'text-forest', sub: 'text-forest/80', tag: 'bg-paper/70 text-forest ring-forest/10', onDark: false },
}
export const toneBg = (slug: ProjectSlug) => TONES[projectCards.find((p) => p.slug === slug)!.tone].bg

function useCanHover() {
  const [canHover, setCanHover] = useState(true)
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    setCanHover(mq.matches)
    const on = () => setCanHover(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return canHover
}

function ProjectCard({ card, index, onOpen, wide }: { card: ProjectCardData; index: number; onOpen: (s: ProjectSlug) => void; wide: boolean }) {
  const { t } = useLang()
  const tone = TONES[card.tone]
  const canHover = useCanHover()
  const status =
    card.slug === 'vice-city'
      ? isLaunched()
        ? { sk: `Beží od ${viceCity.launchLabel.sk}`, en: `Live since ${viceCity.launchLabel.en}` }
        : { sk: `${card.status.sk} ${viceCity.launchLabel.sk}`, en: `${card.status.en} ${viceCity.launchLabel.en}` }
      : card.status
  const Visual = card.slug === 'weby' ? WebVisual : card.slug === 'jarvis' ? JarvisVisual : ViceCityVisual

  return (
    <m.li
      className={`h-full ${wide ? 'md:col-span-2 lg:col-span-1' : ''}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.75, ease: EASE, delay: index * 0.1 }}
    >
      <m.a
        id={`card-${card.slug}`}
        href={`#${card.slug}`}
        onClick={(e) => {
          e.preventDefault()
          onOpen(card.slug)
        }}
        className={`group relative isolate flex h-full flex-col rounded-[var(--radius-l)] p-5 outline-offset-4 sm:p-6 ${tone.text} ${tone.onDark ? 'on-forest' : ''}`}
        initial="rest"
        animate="rest"
        whileHover={canHover ? 'hover' : undefined}
        whileFocus="hover"
        whileInView={canHover ? undefined : 'hover'}
        viewport={{ amount: 0.6 }}
        whileTap={{ scale: 0.985 }}
      >
        <m.span
          layoutId={`card-bg-${card.slug}`}
          className="absolute inset-0 -z-10 shadow-[var(--shadow-lift)]"
          style={{ backgroundColor: tone.bg, borderRadius: 26 }}
          variants={{ rest: { y: 0 }, hover: { y: -6, transition: { duration: 0.4, ease: EASE } } }}
        />
        <m.div
          className={wide ? 'md:grid md:grid-cols-2 md:items-center md:gap-8 lg:block' : undefined}
          variants={{ rest: { y: 0 }, hover: { y: -6, transition: { duration: 0.4, ease: EASE } } }}
        >
          <Visual />
          <div>
          <div className="mt-6 flex items-center justify-between gap-3">
            <span className={`font-display text-[0.85rem] font-semibold ${tone.sub}`}>{t(status)}</span>
            <m.span
              aria-hidden="true"
              className={`grid size-10 place-items-center rounded-full ring-1 ring-inset ${tone.onDark ? 'ring-cream-on-forest/30' : 'ring-forest/20'}`}
              variants={{ rest: { rotate: 0, scale: 1 }, hover: { rotate: 45, scale: 1.08, transition: { duration: 0.4, ease: EASE } } }}
            >
              <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M8 3v10M3 8h10" />
              </svg>
            </m.span>
          </div>
          <h3 className="mt-3 font-display text-step-2 font-bold tracking-[-0.025em]">
            {t(card.title)}
            <span className="sr-only"> – {t(ui.projects.open)}</span>
          </h3>
          <p className={`mt-3 text-[0.98rem] leading-relaxed ${tone.sub}`}>{t(card.summary)}</p>
          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={t(ui.projects.tech)}>
            {card.tags.map((tag) => (
              <li key={tag} className={`rounded-md px-2.5 py-1 font-display text-[0.8rem] font-medium leading-none ring-1 ring-inset ${tone.tag}`}>
                {tag}
              </li>
            ))}
          </ul>
          </div>
        </m.div>
      </m.a>
    </m.li>
  )
}

export function Projects({ onOpen }: { onOpen: (s: ProjectSlug) => void }) {
  const { t } = useLang()
  return (
    <section id="projekty" aria-labelledby="projects-title" className="py-24 sm:py-32">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-end">
          <AnimatedHeading id="projects-title" text={t(ui.projects.title)} className="text-step-4 font-bold tracking-[-0.035em]" />
          <Reveal delay={0.15}>
            <p className="measure text-step-0 text-moss md:justify-self-end">{t(ui.projects.intro)}</p>
          </Reveal>
        </div>
        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {projectCards.map((card, i) => (
            <ProjectCard key={card.slug} card={card} index={i} onOpen={onOpen} wide={i === projectCards.length - 1 && projectCards.length % 2 === 1} />
          ))}
        </ul>
      </div>
    </section>
  )
}
