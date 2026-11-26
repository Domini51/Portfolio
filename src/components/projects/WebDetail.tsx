import { m } from 'motion/react'
import { websites, type Website } from '../../data/projects'
import { useLang } from '../../i18n/LanguageProvider'
import { ui } from '../../i18n/strings'
import { MonitorBuilder } from '../anim/MonitorBuilder'
import { Button, StatusChip, Tag } from '../ui/Button'
import { EASE, Reveal } from '../ui/Reveal'

function ScreenshotFrame({ site }: { site: Website }) {
  const { t } = useLang()
  const host = site.url ? new URL(site.url).host : t(ui.projects.previewSoon)
  return (
    <div className="overflow-hidden rounded-[14px] bg-paper shadow-[var(--shadow-lift)] ring-1 ring-forest/10 transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:-translate-y-1 group-hover:rotate-[-0.4deg]">
      <div className="flex h-8 items-center gap-1.5 border-b border-forest/10 bg-paper-2 px-3" aria-hidden="true">
        <span className="size-2 rounded-full bg-forest/25" />
        <span className="size-2 rounded-full bg-forest/25" />
        <span className="size-2 rounded-full bg-forest/25" />
        <span className="ml-3 truncate rounded bg-paper px-2 py-0.5 font-display text-[0.72rem] text-moss">{host}</span>
      </div>
      {site.image ? (
        <img src={site.image} alt={t(site.name)} width={1600} height={1000} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover object-top" />
      ) : (
        // [DOPLNIŤ: screenshot] – ulož obrázok do /public/projects/ a vyplň `image` v projects.ts
        <div className="relative grid aspect-[16/10] place-items-center overflow-hidden bg-[repeating-linear-gradient(135deg,transparent_0_14px,rgb(30_59_47/0.035)_14px_15px)]">
          <div className="text-center">
            <p className="px-4 font-display text-step-2 font-bold tracking-[-0.03em] text-forest/80">{t(site.name)}</p>
            <p className="mt-1 font-display text-[0.85rem] font-medium text-moss">{t(ui.projects.previewSoon)}</p>
          </div>
        </div>
      )}
    </div>
  )
}

function SiteInfo({ site, small = false }: { site: Website; small?: boolean }) {
  const { t } = useLang()
  return (
    <>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <h4 className={`font-display font-bold tracking-[-0.025em] ${small ? 'text-step-1' : 'text-step-2'}`}>{t(site.name)}</h4>
        {site.status && <StatusChip status="progress">{t(site.status)}</StatusChip>}
        <span className="font-display text-[0.9rem] font-medium text-moss">{site.year}</span>
      </div>
      <p className={`mt-3 leading-relaxed text-forest/85 ${small ? 'text-[0.98rem]' : ''}`}>{t(site.description)}</p>
      <p className="mt-2 text-[0.95rem] text-moss">{t(site.role)}</p>
      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={t(ui.projects.tech)}>
        {site.tech.map((tech) => (
          <li key={tech}>
            <Tag>{tech}</Tag>
          </li>
        ))}
      </ul>
      {site.url && (
        <a
          href={site.url}
          target="_blank" rel="noopener noreferrer"
          className="link-draw mt-4 inline-flex min-h-11 items-center gap-1.5 self-start font-display font-semibold text-oak-ink"
        >
          {t(ui.projects.visit)}
          <span className="sr-only">: {t(site.name)}</span>
          <svg viewBox="0 0 16 16" className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 11 11 5M6 5h5v5" />
          </svg>
        </a>
      )}
    </>
  )
}

const featured = websites.filter((w) => w.featured)
const others = websites.filter((w) => !w.featured)

export default function WebDetail({ onContact }: { onContact: () => void }) {
  const { t } = useLang()
  return (
    <>
      <m.p
        className="measure mt-5 text-step-1 leading-[1.55] text-forest/85"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE, delay: 0.4 }}
      >
        {t(ui.web.lead)}
      </m.p>

      <m.div className="mt-12" initial={{ opacity: 0, y: 40, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.8, ease: EASE, delay: 0.5 }}>
        <MonitorBuilder label={t(ui.web.monitorLabel)} doneLabel={t(ui.web.published)} />
      </m.div>

      <h3 className="mt-24 font-display text-step-3 font-bold tracking-[-0.03em]">{t(ui.web.examples)}</h3>

      <div className="mt-8 grid gap-8">
        {featured.map((site) => (
          <Reveal key={site.id} as="article" className="group grid gap-8 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:items-center lg:gap-12">
            <ScreenshotFrame site={site} />
            <div>
              <SiteInfo site={site} />
            </div>
          </Reveal>
        ))}

        {others.length > 0 && (
          <div>
            <p className="font-display text-[0.92rem] font-semibold text-moss">{t(ui.web.more)}</p>
            <div className="mt-3 grid gap-4 md:grid-cols-2">
              {others.map((site, i) => (
                <Reveal
                  key={site.id}
                  delay={i * 0.1}
                  as="article"
                  className="group rounded-[var(--radius-m)] bg-paper/60 p-5 ring-1 ring-inset ring-forest/10 sm:p-6"
                >
                  <SiteInfo site={site} small />
                </Reveal>
              ))}
            </div>
          </div>
        )}

        <Reveal delay={0.2} as="article">
          <div className="relative overflow-hidden rounded-[var(--radius-l)] bg-forest p-8 text-cream-on-forest on-forest sm:p-12">
            <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
              <div>
                <h4 className="font-display text-step-3 font-bold tracking-[-0.03em]">{t(ui.web.wantTitle)}</h4>
                <p className="measure mt-3 text-cream-on-forest/85">{t(ui.web.wantText)}</p>
              </div>
              <Button variant="light" type="button" onClick={onContact}>
                {t(ui.web.wantCta)}
              </Button>
            </div>
            <span aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full border border-cream-on-forest/10" />
            <span aria-hidden="true" className="pointer-events-none absolute -right-4 -top-4 size-32 rounded-full border border-cream-on-forest/10" />
          </div>
        </Reveal>
      </div>
    </>
  )
}
