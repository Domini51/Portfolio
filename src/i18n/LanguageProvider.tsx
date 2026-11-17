import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { meta } from './strings'

export type Lang = 'sk' | 'en'
/** Text v oboch jazykoch. Všetky texty webu sú v tomto tvare. */
export type L = { sk: string; en: string }

type Ctx = {
  lang: Lang
  setLang: (l: Lang) => void
  t: (text: L) => string
}

const LanguageContext = createContext<Ctx | null>(null)
const STORAGE_KEY = 'ds-lang'

function readInitial(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'sk' || saved === 'en') return saved
  } catch {
    /* súkromné okno – ostane predvolená slovenčina */
  }
  return 'sk'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readInitial)

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    try {
      localStorage.setItem(STORAGE_KEY, l)
    } catch {
      /* ignoruj */
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = meta.title[lang]
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description[lang])
  }, [lang])

  const value = useMemo<Ctx>(() => ({ lang, setLang, t: (text: L) => text[lang] }), [lang, setLang])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLang() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLang musí byť vnútri LanguageProvider')
  return ctx
}
