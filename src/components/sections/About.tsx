import { Cloud, Code2, Languages, Monitor, Network, Workflow } from 'lucide-react'
import { motion } from 'motion/react'
import { about, skillGroups, type SkillGroup } from '../../data/skills'
import { useLang } from '../../i18n/LanguageProvider'
import { ui } from '../../i18n/strings'
import { Monogram } from '../ui/Monogram'
import { AnimatedHeading, EASE, Reveal, Stagger, StaggerItem } from '../ui/Reveal'

const ICONS: Record<SkillGroup['icon'], typeof Code2> = {
  frontend: Code2,
  cloud: Cloud,
  desktop: Monitor,
  automation: Workflow,
  network: Network,
  languages: Languages,
}

/** Miesto na fotku. [DOPLNIŤ: fotka] – ulož do /public/dominik.webp a nahraď obsah za <img>. */
function PhotoPlaceholder() {
  const { t } = useLang()
  return (
    <motion.div
      role="img"
      aria-label={t(ui.about.photoAlt)}
      className="relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-l)] bg-paper-2 ring-1 ring-inset ring-forest/10"
      initial={{ opacity: 0, y: 30, rotate: -2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, ease: EASE }}
    >
      <div className="absolute inset-0 grid place-items-center">
        <Monogram className="size-28 text-[3.4rem] sm:size-36 sm:text-[4.4rem]" />
      </div>
      {/* rysovacie vodítka */}
      <span className="absolute inset-x-6 top-1/2 h-px bg-oak/25" aria-hidden="true" />
      <span className="absolute inset-y-6 left-1/2 w-px bg-oak/25" aria-hidden="true" />
      <span className="absolute inset-5 rounded-[18px] border border-dashed border-forest/15" aria-hidden="true" />
    </motion.div>
  )
}

export function About() {
  const { t, lang } = useLang()
  return (
    <section id="o-mne" aria-labelledby="about-title" className="relative py-24 sm:py-32">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <AnimatedHeading id="about-title" text={t(ui.about.title)} className="mb-10 text-step-4 font-bold tracking-[-0.035em]" />
            <div className="max-w-[17rem] sm:max-w-sm">
              <PhotoPlaceholder />
            </div>
          </div>

          <div>
            <Stagger className="space-y-6 text-step-1 leading-[1.6]" gap={0.12}>
              {about.paragraphs.map((p, i) => (
                <StaggerItem as="p" key={i} className={i === about.paragraphs.length - 1 ? 'font-display font-semibold tracking-[-0.01em]' : 'text-forest/90'}>
                  {t(p)}
                </StaggerItem>
              ))}
            </Stagger>
            <Reveal delay={0.2} className="mt-8">
              <a href="#projekty" className="link-draw inline-flex min-h-11 items-center font-display text-[1.05rem] font-semibold text-oak-ink">
                {t(ui.about.cta)}
              </a>
            </Reveal>

            <h3 className="mt-20 font-display text-step-2 font-bold tracking-[-0.025em]">{t(ui.about.skillsTitle)}</h3>
            <Stagger as="ul" className="mt-8 grid gap-4 sm:grid-cols-2" gap={0.08}>
              {skillGroups.map((g) => {
                const Icon = ICONS[g.icon]
                return (
                  <StaggerItem
                    as="li"
                    key={g.id}
                    className="group rounded-[var(--radius-m)] bg-paper-2/70 p-5 ring-1 ring-inset ring-forest/10 transition-[transform,background-color,box-shadow] duration-300 hover:-translate-y-1 hover:bg-paper-2 hover:shadow-[var(--shadow-lift)]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="grid size-11 place-items-center rounded-xl bg-forest text-paper transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:rotate-[-8deg] group-hover:scale-105">
                        <Icon className="size-5" strokeWidth={1.8} aria-hidden="true" />
                      </span>
                      <h4 className="font-display text-[1.1rem] font-semibold leading-tight tracking-[-0.01em]">{t(g.title)}</h4>
                    </div>
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {g.items.map((item, i) => {
                        const label = typeof item === 'string' ? item : t(item)
                        return (
                          <motion.li
                            key={label}
                            className="rounded-md bg-paper px-2.5 py-1.5 font-display text-[0.85rem] font-medium leading-none ring-1 ring-inset ring-forest/10"
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ type: 'spring', stiffness: 380, damping: 22, delay: 0.25 + i * 0.05 }}
                            whileHover={{ y: -2 }}
                          >
                            {label}
                          </motion.li>
                        )
                      })}
                    </ul>
                  </StaggerItem>
                )
              })}
            </Stagger>

            <h3 className="mt-20 font-display text-step-2 font-bold tracking-[-0.025em]">{t(ui.about.achievementsTitle)}</h3>
            <Stagger as="dl" className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3" gap={0.1}>
              {about.achievements.map((a) => (
                <StaggerItem key={a.label.sk} className="border-t-2 border-forest pt-4">
                  <dt className="sr-only">{t(a.label)}</dt>
                  <dd className="font-display text-step-3 font-bold tracking-[-0.03em]">{lang === 'en' && a.valueEn ? a.valueEn : a.value}</dd>
                  <dd className="mt-1 text-moss">{t(a.label)}</dd>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </div>
    </section>
  )
}
