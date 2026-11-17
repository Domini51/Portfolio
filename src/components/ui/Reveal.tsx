import { motion, type Variants } from 'motion/react'
import { Fragment, type ElementType, type ReactNode } from 'react'

/** Spoločný rytmus animácií – rovnaké krivky a časy na celom webe. */
export const EASE = [0.22, 1, 0.36, 1] as const
const VIEWPORT = { once: true, amount: 0.2, margin: '0px 0px -8% 0px' } as const

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: (delay: number = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE, delay } }),
}

const fadeUpItem: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
}

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  as?: 'div' | 'li' | 'p' | 'section' | 'article' | 'ul' | 'span' | 'dl'
}

/** Jeden prvok, ktorý sa objaví pri scrollovaní (posun + priehľadnosť). */
export function Reveal({ children, className, delay = 0, as = 'div' }: RevealProps) {
  const Tag = motion[as] as ElementType
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={fadeUp}
      custom={delay}
    >
      {children}
    </Tag>
  )
}

/** Kontajner, ktorého deti (StaggerItem) sa objavujú postupne. */
export function Stagger({
  children,
  className,
  as = 'div',
  gap = 0.08,
  delay = 0,
}: RevealProps & { gap?: number }) {
  const Tag = motion[as] as ElementType
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap, delayChildren: delay } } }}
    >
      {children}
    </Tag>
  )
}

export function StaggerItem({ children, className, as = 'div' }: RevealProps) {
  const Tag = motion[as] as ElementType
  return (
    <Tag className={className} variants={fadeUpItem}>
      {children}
    </Tag>
  )
}

/** Nadpis, ktorého slová „vyjdú“ zospodu z masky. */
export function AnimatedHeading({
  text,
  as = 'h2',
  className,
  id,
  delay = 0,
}: {
  text: string
  as?: 'h1' | 'h2' | 'h3'
  className?: string
  id?: string
  delay?: number
}) {
  const Tag = motion[as] as ElementType
  const words = text.split(' ')
  return (
    <Tag
      id={id}
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: delay } } }}
    >
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
            <motion.span
              className="inline-block"
              variants={{
                hidden: { y: '105%' },
                show: { y: '0%', transition: { duration: 0.7, ease: EASE } },
              }}
            >
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </Tag>
  )
}
