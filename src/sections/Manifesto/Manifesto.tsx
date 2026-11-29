import { Fragment, useMemo, useRef, type ReactNode } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react'

import { Button, Container, SectionLabel } from '@/components/ui'
import { fadeUpVariants, VIEWPORT_ONCE } from '@/lib/motion'

import { buildManifestoTokens } from './manifestoData'
import { InlineMediaPill } from './InlineMediaPill'

type ScrollWordProps = {
  progress: MotionValue<number>
  range: [number, number]
  emphasis: boolean
  reduced: boolean
  children: ReactNode
}

/**
 * One word of the manifesto. Each word owns a small slice of the paragraph's
 * scroll progress, so the sentence appears to be read rather than faded in as
 * a block.
 */
function ScrollWord({
  progress,
  range,
  emphasis,
  reduced,
  children,
}: ScrollWordProps) {
  const opacity = useTransform(progress, range, [0.22, 1])

  return (
    <motion.span
      style={{ opacity: reduced ? 1 : opacity }}
      className={emphasis ? 'text-[var(--color-text-secondary)]' : undefined}
    >
      {children}
    </motion.span>
  )
}

/**
 * The sentence finishes revealing at half of the scroll range, while the
 * paragraph is still centred in the viewport. On the current homepage the
 * manifesto is the last section, so completing earlier guarantees every word
 * reaches full opacity before the page runs out of scroll.
 */
const REVEAL_END = 0.5
const REVEAL_WINDOW = 0.14

/** Sequential range for token `index`. */
function tokenRange(index: number, total: number): [number, number] {
  if (total <= 1) return [0, REVEAL_END]

  const start = (index / (total - 1)) * (REVEAL_END - REVEAL_WINDOW)
  return [start, Math.min(REVEAL_END, start + REVEAL_WINDOW)]
}

export function Manifesto() {
  const textRef = useRef<HTMLDivElement | null>(null)
  const prefersReducedMotion = useReducedMotion()
  const reduced = Boolean(prefersReducedMotion)

  const tokens = useMemo(() => buildManifestoTokens(), [])

  const { scrollYProgress } = useScroll({
    target: textRef,
    offset: ['start 0.85', 'end 0.52'],
  })

  return (
    <section
      aria-labelledby="manifesto-title"
      className="relative overflow-x-clip bg-[var(--color-bg-page)] pb-20 pt-10 sm:pb-24 sm:pt-14 lg:pb-32 lg:pt-20"
    >
      <Container className="flex flex-col items-center text-center">
        <h2 id="manifesto-title" className="sr-only">
          About us
        </h2>

        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          <SectionLabel>About us</SectionLabel>
        </motion.div>

        <div
          ref={textRef}
          role="paragraph"
          className="mt-8 max-w-[960px] font-accent font-normal text-[28px] leading-[1.32] tracking-[-0.02em] text-[var(--color-text-primary)] text-pretty sm:mt-10 sm:text-[40px] lg:text-[50px]"
        >
          {tokens.map((token, index) => {
            const range = tokenRange(index, tokens.length)

            return (
              <Fragment key={token.key}>
                {token.type === 'word' ? (
                  <ScrollWord
                    progress={scrollYProgress}
                    range={range}
                    emphasis={token.emphasis}
                    reduced={reduced}
                  >
                    {token.text}
                  </ScrollWord>
                ) : (
                  <InlineMediaPill
                    src={token.pill.src}
                    alt={token.pill.alt}
                    ariaLabel={token.pill.ariaLabel}
                    progress={scrollYProgress}
                    range={range}
                  />
                )}{' '}
              </Fragment>
            )
          })}
        </div>

        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mt-12 sm:mt-14"
        >
          <Button as="link" to="/about" variant="dark" size="md" withArrow>
            More About Us
          </Button>
        </motion.div>
      </Container>
    </section>
  )
}
