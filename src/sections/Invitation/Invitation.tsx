import { useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from 'motion/react'

import { Button, Container, SectionLabel } from '@/components/ui'
import { fadeUpVariants, VIEWPORT_ONCE } from '@/lib/motion'

/** Quiet guarantees beneath the actions. */
const reassurances = [
  '45-minute intro session',
  'Online or quiet studio',
  'Pause or adjust anytime',
]

/** Content enters top to bottom, one soft beat at a time. */
const contentVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
}

/** The four-petal Solene mark, reused as a barely-there background watermark. */
function WatermarkMark() {
  return (
    <>
      <path d="M12 12C9.6 9.7 9.6 5 12 2c2.4 3 2.4 7.7 0 10Z" />
      <path
        d="M12 12C9.6 9.7 9.6 5 12 2c2.4 3 2.4 7.7 0 10Z"
        transform="rotate(90 12 12)"
      />
      <path
        d="M12 12C9.6 9.7 9.6 5 12 2c2.4 3 2.4 7.7 0 10Z"
        transform="rotate(180 12 12)"
      />
      <path
        d="M12 12C9.6 9.7 9.6 5 12 2c2.4 3 2.4 7.7 0 10Z"
        transform="rotate(270 12 12)"
      />
    </>
  )
}

/**
 * Invitation — the closing dark island.
 *
 * A rounded charcoal panel with two diffuse glows, a slowly rotating brand
 * watermark and one calm call to action. No photography, no urgency.
 */
export function Invitation() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const watermarkRotate = useTransform(scrollYProgress, [0, 1], [-12, 18])

  return (
    <section
      id="invitation"
      className="overflow-x-clip bg-[var(--color-bg-page)] pb-16 pt-6 sm:pb-24 sm:pt-10"
    >
      <Container>
        <div
          ref={sectionRef}
          className="relative flex flex-col items-center overflow-hidden rounded-[28px] bg-[var(--color-bg-dark)] px-6 py-16 text-center text-[var(--color-text-inverse)] sm:rounded-[36px] sm:px-12 sm:py-24 lg:px-20 lg:py-28"
        >
          {/* Atmosphere — diffuse light, brand watermark, grain. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-36 left-1/2 h-[280px] w-[560px] -translate-x-1/2 rounded-full bg-white/[0.06] blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-44 left-1/2 h-[240px] w-[520px] -translate-x-1/2 rounded-full bg-[var(--color-accent)]/[0.11] blur-[100px]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <motion.svg
              viewBox="0 0 24 24"
              fill="currentColor"
              style={{ rotate: reduceMotion ? 0 : watermarkRotate }}
              className="h-[340px] w-[340px] text-white/[0.035] sm:h-[460px] sm:w-[460px]"
            >
              <WatermarkMark />
            </motion.svg>
          </div>

          <div aria-hidden="true" className="film-grain" />

          {/* Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            variants={contentVariants}
            className="relative z-10 mx-auto flex max-w-[660px] flex-col items-center"
          >
            <motion.div variants={fadeUpVariants}>
              <SectionLabel tone="dark" className="text-[#FAF9F6]/70">
                Begin Gently
              </SectionLabel>
            </motion.div>

            <motion.h2
              variants={fadeUpVariants}
              className="mt-5 font-accent text-[36px] font-normal leading-[1.06] tracking-[-0.025em] text-[#FAF9F6] sm:text-5xl lg:text-[62px]"
            >
              Start at your own pace
            </motion.h2>

            <motion.p
              variants={fadeUpVariants}
              className="mt-5 max-w-[480px] text-sm leading-relaxed text-[#FAF9F6]/70 sm:text-base lg:text-[17px]"
            >
              Begin with a quiet 45-minute introductory conversation—no
              pressure, no commitments, just space to be heard.
            </motion.p>

            <motion.div
              variants={fadeUpVariants}
              className="mt-9 flex w-full flex-col items-center justify-center gap-4 sm:mt-10 sm:w-auto sm:flex-row sm:gap-5"
            >
              <Button as="link" to="/book" variant="accent" size="lg" withArrow>
                Book Intro Session
              </Button>

              <Link
                to="/programs"
                className="inline-flex items-center justify-center rounded-full border border-white/[0.14] px-5 py-3 text-sm font-medium text-[#FAF9F6]/80 transition-all duration-300 hover:border-white/30 hover:bg-white/[0.04] hover:text-[#FAF9F6]"
              >
                Explore Programs
              </Link>
            </motion.div>

            <motion.div
              variants={fadeUpVariants}
              className="mt-12 flex w-full max-w-[540px] flex-wrap items-center justify-center gap-x-6 gap-y-2.5 border-t border-white/[0.08] pt-7 text-xs text-[#FAF9F6]/55 sm:mt-14"
            >
              {reassurances.map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]/80"
                  />
                  {item}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
