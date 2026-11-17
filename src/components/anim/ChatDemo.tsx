import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { jarvis } from '../../data/projects'
import { useLang } from '../../i18n/LanguageProvider'
import { ui } from '../../i18n/strings'
import { EASE } from '../ui/Reveal'

/** Animovaný chat s ilustračnými rozhovormi. Prepína sa sám, dá sa aj ručne. */
export function ChatDemo({ onSpeaking }: { onSpeaking?: (state: 'thinking' | 'speaking' | null) => void }) {
  const { t } = useLang()
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.4 })
  const [conv, setConv] = useState(0)
  const [shown, setShown] = useState(reduce ? 99 : 0)
  const [typing, setTyping] = useState(false)
  const messages = jarvis.chat[conv] ?? []
  const goTo = (i: number) => {
    setShown(reduce ? 99 : 0)
    setTyping(false)
    setConv(i)
  }

  useEffect(() => {
    if (reduce) {
      setShown(99)
      return
    }
    if (!inView) return
    const timers: number[] = []
    let at = 400
    setShown(0)
    messages.forEach((m, i) => {
      if (m.who === 'jarvis') {
        timers.push(window.setTimeout(() => {
          setTyping(true)
          onSpeaking?.('thinking')
        }, at))
        at += 900
      }
      timers.push(
        window.setTimeout(() => {
          setTyping(false)
          setShown(i + 1)
          if (m.who === 'jarvis') onSpeaking?.('speaking')
        }, at),
      )
      at += m.who === 'jarvis' ? 1800 : 1000
    })
    timers.push(window.setTimeout(() => onSpeaking?.(null), at))
    timers.push(window.setTimeout(() => goTo((conv + 1) % jarvis.chat.length), at + 1600))
    return () => {
      timers.forEach(clearTimeout)
      setTyping(false)
    }
  }, [conv, inView, reduce])

  return (
    <div ref={ref} className="overflow-hidden rounded-[var(--radius-m)] bg-forest-ink/60 ring-1 ring-inset ring-cream-on-forest/10">
      <div className="flex items-center justify-between gap-3 border-b border-cream-on-forest/10 px-4 py-3">
        <span className="flex items-center gap-2 font-display text-[0.9rem] font-semibold">
          <span className="size-2 rounded-full bg-oak-light animate-[pulse-dot_2s_ease-in-out_infinite]" aria-hidden="true" />
          Jarvis
        </span>
        <span className="rounded-md bg-cream-on-forest/10 px-2 py-1 font-display text-[0.75rem] font-semibold text-cream-on-forest/85">
          {t(ui.projects.illustrative)}
        </span>
      </div>

      <div className="relative h-[19rem] overflow-hidden" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={conv}
            className="absolute inset-0 flex flex-col justify-end gap-3 p-4 sm:p-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -16, transition: { duration: 0.3 } }}
          >
            {messages.slice(0, shown).map((m, i) =>
              m.who === 'action' ? (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="flex items-center gap-2 self-center rounded-full bg-cream-on-forest/8 px-3 py-1.5 font-display text-[0.78rem] font-medium text-cream-on-forest/80 ring-1 ring-inset ring-cream-on-forest/15"
                >
                  <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m3.5 8.5 3 3 6-7" />
                  </svg>
                  {t(m.text)}
                </motion.p>
              ) : (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 14, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[0.95rem] leading-snug ${
                    m.who === 'me'
                      ? 'self-end rounded-br-md bg-oak-light text-forest-ink'
                      : 'self-start rounded-bl-md bg-cream-on-forest/12 text-cream-on-forest'
                  }`}
                  style={{ transformOrigin: m.who === 'me' ? '100% 100%' : '0% 100%' }}
                >
                  <span className="sr-only">{m.who === 'me' ? t(ui.jarvis.you) : 'Jarvis'}: </span>
                  {t(m.text)}
                </motion.div>
              ),
            )}
            {typing && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-1 self-start rounded-2xl rounded-bl-md bg-cream-on-forest/12 px-4 py-3"
                aria-hidden="true"
              >
                {[0, 1, 2].map((d) => (
                  <motion.span
                    key={d}
                    className="size-1.5 rounded-full bg-cream-on-forest/70"
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 0.7, repeat: Infinity, delay: d * 0.12 }}
                  />
                ))}
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex gap-1 border-t border-cream-on-forest/10 p-2" role="group" aria-label={t(ui.jarvis.chatTitle)}>
        {jarvis.chat.map((c, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goTo(i)}
            aria-pressed={conv === i}
            aria-label={t(c[0]!.text)}
            className="group grid min-h-11 flex-1 place-items-center rounded-lg transition-colors hover:bg-cream-on-forest/5"
          >
            <span className={`h-1 w-full max-w-12 rounded-full transition-colors duration-300 ${conv === i ? 'bg-oak-light' : 'bg-cream-on-forest/20 group-hover:bg-cream-on-forest/40'}`} />
          </button>
        ))}
      </div>
    </div>
  )
}
