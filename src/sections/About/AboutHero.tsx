import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'

import { Container, MediaFrame, SectionLabel } from '@/components/ui'
import { fadeUpVariants, VIEWPORT_ONCE } from '@/lib/motion'
import { aboutPhilosophy, aboutSpace } from './aboutData'

/**
 * AboutHero — the opening spread.
 *
 * A left-aligned editorial title, a wide sunlit studio frame with a gentle
 * scroll parallax, then a two-column statement of the Solene philosophy.
 */
export function AboutHero() {
  const frameRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  })

  const frameY = useTransform(scrollYProgress, [0, 1], [-20, 20])

  return (
    <section className="pb-16 pt-32 sm:pb-24 sm:pt-40">
      <Container>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={fadeUpVariants}
          className="max-w-[780px]"
        >
          <SectionLabel>About Solene</SectionLabel>

          <h1 className="mt-5 font-accent font-normal text-[38px] leading-[1.06] tracking-[-0.025em] text-[var(--color-text-primary)] sm:text-5xl lg:text-[64px]">
            A quieter way to care for the mind
          </h1>

          <p className="mt-5 max-w-[540px] text-base leading-relaxed text-[var(--color-text-secondary)] sm:text-lg">
            Solene was created as an antidote to constant urgency—a calm,
            human-centered space for steady clarity and lasting balance.
          </p>
        </motion.div>

        {/* Wide studio frame. The fade lives on the outer wrapper so the
            parallax transform stays alone on the inner motion layer. */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={fadeUpVariants}
          className="mt-10 sm:mt-14"
        >
          <div
            ref={frameRef}
            className="relative aspect-[16/10] overflow-hidden rounded-[24px] bg-[var(--color-bg-subtle)] sm:aspect-[21/10] sm:rounded-[32px]"
          >
            <motion.div
              style={{ y: reduceMotion ? 0 : frameY }}
              className="absolute inset-x-0 -bottom-6 -top-6 scale-[1.08]"
            >
              <MediaFrame
                src={aboutSpace.src}
                alt={aboutSpace.alt}
                className="h-full w-full rounded-none"
              />
            </motion.div>

            <div aria-hidden="true" className="film-grain" />
          </div>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 items-start gap-8 sm:mt-16 lg:grid-cols-12 lg:gap-14">
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            variants={fadeUpVariants}
            className="font-accent text-2xl font-normal leading-[1.22] tracking-[-0.015em] text-[var(--color-text-primary)] sm:text-[30px] lg:col-span-5"
          >
            {aboutPhilosophy.thesis}
          </motion.p>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            variants={fadeUpVariants}
            className="space-y-4 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base lg:col-span-7"
          >
            {aboutPhilosophy.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
