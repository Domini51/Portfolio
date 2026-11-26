import { AnimatePresence, LazyMotion, MotionConfig } from 'motion/react'
import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { shouldPlayIntro } from './components/intro/introState'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { ProjectPanel } from './components/projects/ProjectPanel'
import { About } from './components/sections/About'
import { Building } from './components/sections/Building'
import { Contact } from './components/sections/Contact'
import { Hero } from './components/sections/Hero'
import { Projects } from './components/sections/Projects'
import { projectSlugs } from './data/projects'
import { useProjectRoute } from './hooks/useHashRoute'
import { useLang } from './i18n/LanguageProvider'
import { ui } from './i18n/strings'

const Intro = lazy(() => import('./components/intro/Intro'))
const loadMotionFeatures = () => import('./motionFeatures').then((mod) => mod.default)

export default function App() {
  const { t } = useLang()
  const [intro, setIntro] = useState(shouldPlayIntro)
  const [revealed, setRevealed] = useState(() => !intro)
  const { slug, open, close } = useProjectRoute()
  const onIntroDone = useCallback(() => setIntro(false), [])
  const onIntroReveal = useCallback(() => setRevealed(true), [])

  // Priamy odkaz na sekciu (/#kontakt) – obsah sa vykreslí až po načítaní JS, preto sa posunieme sami
  useEffect(() => {
    if (!revealed) return
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (!id || (projectSlugs as string[]).includes(id)) return
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }))
  }, [revealed])

  // Pod otvoreným panelom alebo úvodom sa stránka neposúva
  useEffect(() => {
    const lock = intro || !!slug
    document.documentElement.style.overflow = lock ? 'hidden' : ''
  }, [intro, slug])

  return (
    <LazyMotion features={loadMotionFeatures} strict>
    <MotionConfig reducedMotion="user">
      <div inert={intro || !!slug}>
        <a
          id="skip-link"
          href="#obsah"
          className="sr-only-focusable fixed left-4 top-4 z-[100] rounded-full bg-forest px-5 py-3 font-display font-semibold text-paper"
        >
          {t(ui.skip)}
        </a>
        <Header hidden={!revealed} />
        <main id="obsah">
          <Hero ready={revealed} />
          <Projects onOpen={open} />
          <Building />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>

      <AnimatePresence>{slug && <ProjectPanel key={slug} slug={slug} onClose={close} />}</AnimatePresence>
      <AnimatePresence>
        {intro && (
          <Suspense fallback={<div className="fixed inset-0 z-[var(--z-intro)] bg-paper" />}>
            <Intro onReveal={onIntroReveal} onDone={onIntroDone} />
          </Suspense>
        )}
      </AnimatePresence>
    </MotionConfig>
    </LazyMotion>
  )
}
