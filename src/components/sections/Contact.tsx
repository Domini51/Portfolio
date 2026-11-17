import { ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { useId, useRef, useState, type FormEvent } from 'react'
import { contact } from '../../data/contact'
import { useLang } from '../../i18n/LanguageProvider'
import { ui } from '../../i18n/strings'
import { BrandIcon } from '../ui/BrandIcon'
import { Button } from '../ui/Button'
import { AnimatedHeading, EASE, Reveal, Stagger, StaggerItem } from '../ui/Reveal'

function CopyEmail() {
  const { t } = useLang()
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')
  const timer = useRef<number>(0)

  const copy = async () => {
    window.clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText(contact.email)
      setState('copied')
    } catch {
      setState('failed')
    }
    timer.current = window.setTimeout(() => setState('idle'), 2600)
  }

  return (
    <div>
      <button
        type="button"
        onClick={copy}
        className="relative inline-flex min-h-11 items-center gap-2 overflow-hidden rounded-full bg-cream-on-forest/10 px-4 font-display text-[0.92rem] font-semibold ring-1 ring-inset ring-cream-on-forest/20 transition-[transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-cream-on-forest/15 active:scale-95"
      >
        <span className="relative grid size-4 place-items-center">
          <AnimatePresence mode="wait" initial={false}>
            {state === 'copied' ? (
              <m.span key="ok" initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }} transition={{ type: 'spring', stiffness: 500, damping: 22 }}>
                <Check className="size-4 text-oak-light" strokeWidth={2.4} aria-hidden="true" />
              </m.span>
            ) : (
              <m.span key="copy" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ duration: 0.2 }}>
                <Copy className="size-4" strokeWidth={1.9} aria-hidden="true" />
              </m.span>
            )}
          </AnimatePresence>
        </span>
        <AnimatePresence mode="wait" initial={false}>
          <m.span
            key={state === 'copied' ? 'copied' : 'copy'}
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -14, opacity: 0 }}
            transition={{ duration: 0.22, ease: EASE }}
          >
            {state === 'copied' ? t(ui.contact.copied) : t(ui.contact.copy)}
          </m.span>
        </AnimatePresence>
      </button>
      <p className="mt-2 min-h-[1.25rem] text-[0.85rem] text-oak-light" role="status">
        {state === 'failed' ? t(ui.contact.copyFailed) : state === 'copied' ? <span className="sr-only">{t(ui.contact.copied)}</span> : null}
      </p>
    </div>
  )
}

type Field = 'name' | 'email' | 'message'
type ErrKey = 'errName' | 'errEmail' | 'errMessage'
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function ContactForm() {
  const { t } = useLang()
  const uid = useId()
  const [values, setValues] = useState<Record<Field, string>>({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<Partial<Record<Field, ErrKey>>>({})
  const [sent, setSent] = useState(false)
  const refs = { name: useRef<HTMLInputElement>(null), email: useRef<HTMLInputElement>(null), message: useRef<HTMLTextAreaElement>(null) }

  const validate = (v: Record<Field, string>) => {
    const e: Partial<Record<Field, ErrKey>> = {}
    if (v.name.trim().length < 2) e.name = 'errName'
    if (!EMAIL_RE.test(v.email.trim())) e.email = 'errEmail'
    if (v.message.trim().length < 10) e.message = 'errMessage'
    return e
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate(values)
    setErrors(e)
    const first = (['name', 'email', 'message'] as Field[]).find((f) => e[f])
    if (first) {
      refs[first].current?.focus()
      setSent(false)
      return
    }
    const body = `${values.message.trim()}\n\n—\n${values.name.trim()}\n${values.email.trim()}`
    const href = `mailto:${contact.email}?subject=${encodeURIComponent(`${t(ui.contact.form.subject)} – ${values.name.trim()}`)}&body=${encodeURIComponent(body)}`
    window.location.href = href
    setSent(true)
  }

  const set = (f: Field) => (ev: { target: { value: string } }) => {
    const next = { ...values, [f]: ev.target.value }
    setValues(next)
    if (errors[f]) setErrors((old) => ({ ...old, [f]: validate(next)[f] }))
  }

  const fieldCls = (f: Field) =>
    `mt-2 block w-full rounded-xl bg-paper px-4 py-3 text-forest-ink placeholder:text-moss ring-1 ring-inset transition-[box-shadow] duration-300 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oak-light ${
      errors[f] ? 'ring-2 ring-[#b4532a]' : 'ring-forest/15 focus:ring-forest/40'
    }`

  const hasErrors = Object.values(errors).some(Boolean)

  return (
    <form noValidate onSubmit={onSubmit} className="rounded-[var(--radius-l)] bg-paper p-6 text-forest sm:p-8" aria-labelledby={`${uid}-title`}>
      <h3 id={`${uid}-title`} className="font-display text-step-2 font-bold tracking-[-0.025em]">
        {t(ui.contact.form.title)}
      </h3>

      <AnimatePresence>
        {hasErrors && (
          <m.p
            role="alert"
            className="mt-4 rounded-lg bg-[#b4532a]/10 px-3 py-2 text-[0.92rem] font-medium text-[#8a3c1c]"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            {t(ui.contact.form.errSummary)}
          </m.p>
        )}
      </AnimatePresence>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {(['name', 'email'] as const).map((f) => (
          <div key={f}>
            <label htmlFor={`${uid}-${f}`} className="font-display text-[0.95rem] font-semibold">
              {t(ui.contact.form[f])}
            </label>
            <input
              ref={refs[f]}
              id={`${uid}-${f}`}
              name={f}
              type={f === 'email' ? 'email' : 'text'}
              autoComplete={f === 'email' ? 'email' : 'name'}
              inputMode={f === 'email' ? 'email' : undefined}
              required
              maxLength={f === 'email' ? 120 : 80}
              value={values[f]}
              onChange={set(f)}
              aria-invalid={!!errors[f]}
              aria-describedby={errors[f] ? `${uid}-${f}-err` : undefined}
              className={fieldCls(f)}
            />
            <FieldError id={`${uid}-${f}-err`} errKey={errors[f]} />
          </div>
        ))}
      </div>
      <div className="mt-5">
        <label htmlFor={`${uid}-message`} className="font-display text-[0.95rem] font-semibold">
          {t(ui.contact.form.message)}
        </label>
        <textarea
          ref={refs.message}
          id={`${uid}-message`}
          name="message"
          rows={5}
          required
          maxLength={3000}
          value={values.message}
          onChange={set('message')}
          placeholder={t(ui.contact.form.messagePlaceholder)}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? `${uid}-message-err` : undefined}
          className={`${fieldCls('message')} resize-y`}
        />
        <FieldError id={`${uid}-message-err`} errKey={errors.message} />
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-[0.85rem] leading-snug text-moss">{t(ui.contact.form.note)}</p>
        <Button type="submit" className="shrink-0">
          <Mail className="size-4" strokeWidth={2} aria-hidden="true" />
          {t(ui.contact.form.submit)}
        </Button>
      </div>

      <div aria-live="polite">
        <AnimatePresence>
          {sent && (
            <m.p
              className="mt-5 flex items-start gap-2 rounded-lg bg-forest/8 px-3 py-2.5 text-[0.92rem] leading-snug"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
            >
              <Check className="mt-0.5 size-4 shrink-0 text-forest" strokeWidth={2.4} aria-hidden="true" />
              {t(ui.contact.form.success)}
            </m.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  )
}

function FieldError({ id, errKey }: { id: string; errKey?: ErrKey }) {
  const { t } = useLang()
  const text = errKey ? t(ui.contact.form[errKey]) : undefined
  return (
    <AnimatePresence initial={false}>
      {text && (
        <m.p
          id={id}
          className="mt-1.5 flex items-center gap-1.5 text-[0.88rem] font-medium text-[#8a3c1c]"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
        >
          <span aria-hidden="true" className="grid size-4 place-items-center rounded-full bg-[#8a3c1c] text-[0.7rem] font-bold text-paper">
            !
          </span>
          {text}
        </m.p>
      )}
    </AnimatePresence>
  )
}

export function Contact() {
  const { t } = useLang()
  return (
    <section id="kontakt" tabIndex={-1} aria-labelledby="contact-title" className="outline-none on-forest relative overflow-hidden bg-forest py-16 text-cream-on-forest sm:py-20 lg:py-24">
      <m.span
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 size-[34rem] rounded-full border border-cream-on-forest/10"
        initial={{ scale: 0.6, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: EASE }}
      />
      <m.span
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 size-[22rem] rounded-full border border-cream-on-forest/10"
        initial={{ scale: 0.6, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: EASE, delay: 0.15 }}
      />

      <div className="wrap relative grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
        <div>
          <AnimatedHeading id="contact-title" text={t(ui.contact.title)} className="text-step-4 font-bold tracking-[-0.035em]" />
          <Reveal delay={0.15}>
            <p className="measure mt-6 text-step-1 leading-[1.55] text-cream-on-forest/85">{t(ui.contact.lead)}</p>
          </Reveal>

          <Stagger as="ul" className="mt-10 space-y-4" delay={0.2}>
            <StaggerItem as="li">
              <a href={contact.phoneHref} className="group flex min-h-14 items-center gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-cream-on-forest/10 ring-1 ring-inset ring-cream-on-forest/20 transition-[transform,background-color] duration-300 group-hover:scale-110 group-hover:bg-oak-light group-hover:text-forest">
                  <Phone className="size-5" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-display text-[0.85rem] font-semibold text-cream-on-forest/70">{t(ui.contact.phone)}</span>
                  <span className="link-draw [background-size:0%_1px] pointer-coarse:[background-size:100%_1px] font-display text-step-2 font-bold tracking-[-0.02em] group-hover:[background-size:100%_1px]">
                    {contact.phoneDisplay}
                  </span>
                  <ArrowUpRight className="ml-1 inline size-5 align-[-0.1em] text-oak-light transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2} aria-hidden="true" />
                </span>
              </a>
            </StaggerItem>
            <StaggerItem as="li">
              <a href={`mailto:${contact.email}`} className="group flex min-h-14 items-center gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-cream-on-forest/10 ring-1 ring-inset ring-cream-on-forest/20 transition-[transform,background-color] duration-300 group-hover:scale-110 group-hover:bg-oak-light group-hover:text-forest">
                  <Mail className="size-5" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-[0.85rem] font-semibold text-cream-on-forest/70">{t(ui.contact.email)}</span>
                  <span className="link-draw [background-size:0%_1px] pointer-coarse:[background-size:100%_1px] break-all font-display text-step-1 font-bold tracking-[-0.015em] group-hover:[background-size:100%_1px] sm:text-step-2">
                    {contact.email}
                  </span>
                  <ArrowUpRight className="ml-1 inline size-5 align-[-0.1em] text-oak-light transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2} aria-hidden="true" />
                </span>
              </a>
            </StaggerItem>
            <StaggerItem as="li" className="pl-16">
              <CopyEmail />
            </StaggerItem>
          </Stagger>

          <Reveal delay={0.3} className="mt-10">
            <p className="font-display text-[0.95rem] font-semibold text-cream-on-forest/70">{t(ui.contact.elsewhere)}</p>
            <ul className="mt-3 flex flex-wrap gap-3">
              {contact.socials.map((s) => (
                <li key={s.id}>
                  {!s.url ? (
                    <span className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-dashed border-cream-on-forest/30 px-4 font-display text-[0.95rem] font-semibold text-cream-on-forest/70">
                      <BrandIcon name={s.id} className="size-5" />
                      {s.name}
                      <span>{t(ui.contact.soon)}</span>
                    </span>
                  ) : (
                  <a
                    href={s.url}
                    target="_blank" rel="noopener noreferrer"
                    className="group inline-flex min-h-12 items-center gap-2.5 rounded-full bg-cream-on-forest/10 px-4 font-display text-[0.95rem] font-semibold ring-1 ring-inset ring-cream-on-forest/20 transition-[transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-cream-on-forest/15"
                  >
                    <BrandIcon name={s.id} className="size-5 transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110" />
                    {s.name}
                    <span className="text-cream-on-forest/70">{s.handle}</span>
                  </a>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  )
}
