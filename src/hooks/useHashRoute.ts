import { useCallback, useEffect, useRef, useState } from 'react'
import type { ProjectSlug } from '../data/projects'

const SLUGS: ProjectSlug[] = ['weby', 'jarvis', 'vice-city']

function readSlug(): ProjectSlug | null {
  const hash = decodeURIComponent(window.location.hash.slice(1))
  return (SLUGS as string[]).includes(hash) ? (hash as ProjectSlug) : null
}

/**
 * Otvorený projekt je v URL (#jarvis…), takže sa dá zdieľať a funguje tlačidlo Späť.
 * Ostatné kotvy (#kontakt…) nechávame prehliadaču na scroll.
 */
export function useProjectRoute() {
  const [slug, setSlug] = useState<ProjectSlug | null>(readSlug)
  const pushedByApp = useRef(false)

  useEffect(() => {
    const onHash = () => {
      const next = readSlug()
      // Projekt otvorený odkazom (napr. z časovej osi) má tiež záznam v histórii → zatvára sa cez Späť
      pushedByApp.current = !!next
      setSlug(next)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const open = useCallback((next: ProjectSlug) => {
    if (readSlug() === next) return
    pushedByApp.current = true
    window.location.hash = next
  }, [])

  /** Zavrie panel. `then` = kotva, na ktorú sa má potom posunúť (napr. 'kontakt'). */
  const close = useCallback((then?: string) => {
    const goTo = () => {
      if (!then) return
      document.getElementById(then)?.scrollIntoView({ block: 'start' })
      history.replaceState(null, '', `#${then}`)
    }
    if (pushedByApp.current) {
      pushedByApp.current = false
      history.back()
      if (then) window.addEventListener('hashchange', () => requestAnimationFrame(goTo), { once: true })
    } else {
      history.replaceState(null, '', then ? `#${then}` : '#projekty')
      setSlug(null)
      if (then) requestAnimationFrame(goTo)
      else document.getElementById('projekty')?.scrollIntoView({ block: 'start' })
    }
  }, [])

  return { slug, open, close }
}
