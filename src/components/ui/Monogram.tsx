/** Monogram DŠ – rovnaký tvar ako favicon. */
export function Monogram({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-grid aspect-square place-items-center rounded-[28%] bg-forest font-display font-bold leading-none tracking-[-0.06em] text-paper ${className}`}
    >
      <span className="translate-y-[2%] text-[0.95em] [font-stretch:85%]">DŠ</span>
      <span className="absolute bottom-[16%] right-[14%] size-[14%] rounded-full bg-oak" />
    </span>
  )
}
