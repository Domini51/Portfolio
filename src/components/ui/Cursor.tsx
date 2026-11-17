import { motion } from 'motion/react'

/** Kurzor so šípkou a menovkou – používa ho úvod aj animácia monitora. */
export function CursorGlyph({
  label,
  color,
  textColor = '#F3EDE2',
  pressed = false,
  size = 'md',
}: {
  label: string
  color: string
  textColor?: string
  pressed?: boolean
  size?: 'sm' | 'md'
}) {
  const s = size === 'sm' ? 0.72 : 1
  return (
    <div className="pointer-events-none relative" style={{ transform: `scale(${s})`, transformOrigin: '0 0' }}>
      <motion.svg
        width="22"
        height="24"
        viewBox="0 0 22 24"
        aria-hidden="true"
        animate={{ scale: pressed ? 0.82 : 1 }}
        transition={{ duration: 0.12 }}
        style={{ transformOrigin: '2px 2px', filter: 'drop-shadow(0 2px 3px rgb(22 41 31 / 0.28))' }}
      >
        <path
          d="M2.2 1.6 19.4 10.4c.9.46.8 1.78-.17 2.07l-6.9 2.1-3.4 6.5c-.47.9-1.8.75-2.06-.23L1.3 2.8c-.2-.8.6-1.5 1.33-1.2Z"
          fill={color}
          stroke="#fff"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </motion.svg>
      <span
        className="absolute left-[18px] top-[20px] whitespace-nowrap rounded-[7px] rounded-tl-[2px] px-2 py-[3px] font-display text-[12px] font-semibold leading-none tracking-[0]"
        style={{ background: color, color: textColor }}
      >
        {label}
      </span>
      {pressed && (
        <span
          className="absolute left-[3px] top-[3px] block size-8 rounded-full border-2"
          style={{ borderColor: color, animation: 'click-ring 0.45s ease-out forwards' }}
        />
      )}
    </div>
  )
}
