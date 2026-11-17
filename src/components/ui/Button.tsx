import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'light' | 'ghost'

const base =
  'group/btn relative inline-flex min-h-12 items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 font-display text-[1rem] font-semibold tracking-[-0.01em] transition-[transform,color,box-shadow] duration-300 ease-[var(--ease-out-soft)] active:scale-[0.97] isolate'

const variants: Record<Variant, string> = {
  primary:
    'bg-forest text-paper shadow-[var(--shadow-lift)] hover:-translate-y-0.5 before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:bg-forest-2 before:transition-transform before:duration-500 before:ease-[var(--ease-out-soft)] hover:before:scale-x-100',
  light:
    'bg-cream-on-forest text-forest hover:-translate-y-0.5 before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:bg-oak-light before:transition-transform before:duration-500 before:ease-[var(--ease-out-soft)] hover:before:scale-x-100',
  ghost:
    'text-forest ring-1 ring-forest/25 ring-inset hover:ring-forest/60 hover:-translate-y-0.5 before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:bg-paper-2 before:transition-transform before:duration-500 before:ease-[var(--ease-out-soft)] hover:before:scale-y-100',
}

export function ButtonLink({
  variant = 'primary',
  className = '',
  children,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant; children: ReactNode }) {
  return (
    <a className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </a>
  )
}

export function Button({
  variant = 'primary',
  className = '',
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; children: ReactNode }) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </button>
  )
}

/** Štítok technológie – pri hoveri sa jemne nadvihne. */
export function Tag({ children, onDark = false }: { children: ReactNode; onDark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-md px-2.5 py-1 font-display text-[0.82rem] font-medium leading-none transition-transform duration-300 ease-[var(--ease-out-soft)] hover:-translate-y-0.5 ${
        onDark ? 'bg-cream-on-forest/10 text-cream-on-forest ring-1 ring-cream-on-forest/20 ring-inset' : 'bg-paper-2 text-forest ring-1 ring-forest/10 ring-inset'
      }`}
    >
      {children}
    </span>
  )
}

/** Stav (Hotové / Rozpracované / Plánované / Vo vývoji). */
export function StatusChip({
  status,
  children,
  onDark = false,
  dot: showDot = true,
}: {
  status: 'done' | 'progress' | 'planned'
  children: ReactNode
  onDark?: boolean
  dot?: boolean
}) {
  const dot =
    status === 'done'
      ? onDark
        ? 'bg-cream-on-forest'
        : 'bg-forest'
      : status === 'progress'
        ? 'bg-oak animate-[pulse-dot_1.8s_ease-in-out_infinite]'
        : 'ring-1 ring-inset ring-current bg-transparent'
  return (
    <span
      className={`inline-flex items-center gap-2 font-display text-[0.82rem] font-semibold leading-none ${
        onDark ? 'text-cream-on-forest' : status === 'progress' ? 'text-oak-ink' : status === 'planned' ? 'text-moss' : 'text-forest'
      }`}
    >
      {showDot && <span className={`inline-block size-2 rounded-full ${dot}`} aria-hidden="true" />}
      {children}
    </span>
  )
}
