import { projectSlugs } from '../../data/projects'

/** Úvod sa prehrá raz za reláciu prehliadača. */
export const INTRO_KEY = 'ds-intro-seen'

export function shouldPlayIntro() {
  // ?intro=0 – úvod sa preskočí (na testy a pri zdieľaní odkazu)
  if (new URLSearchParams(window.location.search).get('intro') === '0') return false
  try {
    if (sessionStorage.getItem(INTRO_KEY)) return false
  } catch {
    return false
  }
  // Pri otvorení konkrétneho projektu (#jarvis…) úvod nezdržiava.
  return !projectSlugs.some((s) => `#${s}` === window.location.hash)
}
