import { AnimatePresence, m, useInView, useReducedMotion } from 'motion/react'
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
    messages.forEach((msg, i) => {
      if (msg.who === 'jarvis') {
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
          if (msg.who === 'jarvis') onSpeaking?.('speaking')
        }, at),
      )
      at += msg.who === 'jarvis' ? 1800 : 1000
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
          <m.div
            key={conv}
            className="absolute inset-0 flex flex-col justify-end gap-3 p-4 sm:p-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -16, transition: { duration: 0.3 } }}
          >
            {messages.slice(0, shown).map((msg, i) =>
              msg.who === 'action' ? (
                <m.p
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="flex items-center gap-2 self-center rounded-full bg-cream-on-forest/8 px-3 py-1.5 font-display text-[0.78rem] font-medium text-cream-on-forest/80 ring-1 ring-inset ring-cream-on-forest/15"
                >
                  <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m3.5 8.5 3 3 6-7" />
                  </svg>
                  {t(msg.text)}
                </m.p>
              ) : (
                <m.div
                  key={i}
                  initial={{ opacity: 0, y: 14, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[0.95rem] leading-snug ${
                    msg.who === 'me'
                      ? 'self-end rounded-br-md bg-oak-light text-forest-ink'
                      : 'self-start rounded-bl-md bg-cream-on-forest/12 text-cream-on-forest'
                  }`}
                  style={{ transformOrigin: msg.who === 'me' ? '100% 100%' : '0% 100%' }}
                >
                  <span className="sr-only">{msg.who === 'me' ? t(ui.jarvis.you) : 'Jarvis'}: </span>
                  {t(msg.text)}
                </m.div>
              ),
            )}
            {typing && (
              <m.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-1 self-start rounded-2xl rounded-bl-md bg-cream-on-forest/12 px-4 py-3"
                aria-hidden="true"
              >
                {[0, 1, 2].map((d) => (
                  <m.span
                    key={d}
                    className="size-1.5 rounded-full bg-cream-on-forest/70"
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 0.7, repeat: Infinity, delay: d * 0.12 }}
                  />
                ))}
              </m.div>
            )}
          </m.div>
        </AnimatePresence>
      </div>

      <div className="border-t border-cream-on-forest/10 px-3 pb-3 pt-2.5">
        <p id="chat-pick" className="px-1 font-display text-[0.78rem] font-semibold text-cream-on-forest/70">
          {t(ui.jarvis.chatPick)}
        </p>
        <div className="mt-1.5 grid grid-cols-2 gap-1.5 sm:grid-cols-4" role="group" aria-labelledby="chat-pick">
          {jarvis.chat.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-pressed={conv === i}
              className={`relative min-h-11 overflow-hidden rounded-lg px-2 font-display text-[0.85rem] font-semibold ring-1 ring-inset transition-colors duration-300 ${
                conv === i
                  ? 'bg-oak-light text-forest-ink ring-oak-light'
                  : 'text-cream-on-forest/85 ring-cream-on-forest/20 hover:bg-cream-on-forest/10 hover:ring-cream-on-forest/40'
              }`}
            >
              {t(jarvis.chatLabels[i] ?? { sk: `${i + 1}`, en: `${i + 1}` })}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
