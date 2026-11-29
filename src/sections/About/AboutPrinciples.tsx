import { motion, type Variants } from 'motion/react'

import { Container, SectionLabel } from '@/components/ui'
import { fadeUpVariants, VIEWPORT_ONCE } from '@/lib/motion'
import { cn } from '@/lib/cn'
import { aboutPrinciples, workFormatMarkers } from './aboutData'

/** The three principles enter one after another, separated by hairlines only. */
const principlesVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
}

/**
 * AboutPrinciples — pure typography on the light page.
 *
 * An editorial split: the guiding statement on the left, three open
 * principles on the right, then three quiet markers of how the practice works.
 * No cards, fills or shadows.
 */
export function AboutPrinciples() {
  return (
    <section className="border-t border-[var(--color-border-subtle)] py-16 sm:py-24">
      <Container>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            variants={fadeUpVariants}
            className="lg:col-span-5"
          >
            <SectionLabel>What Guides Us</SectionLabel>

            <h2 className="mt-4 font-accent font-normal text-3xl leading-[1.1] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-4xl lg:text-[44px]">
              Three quiet principles behind every session
            </h2>

            <p className="mt-4 max-w-[380px] text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
              Everything we design—from the light in our rooms to the cadence of
              a conversation—follows the same calm standard.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            variants={principlesVariants}
            className="lg:col-span-7"
          >
            {aboutPrinciples.map((principle, index) => (
              <motion.article
                key={principle.id}
                variants={fadeUpVariants}
                className={cn(
                  'border-b border-[var(--color-border-subtle)] py-6 sm:py-7',
                  index === 0 && 'border-t',
                )}
              >
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rounded-full bg-[var(--color-accent)]"
                  />
                  <h3 className="font-accent font-normal text-2xl leading-[1.2] text-[var(--color-text-primary)] sm:text-[26px]">
                    {principle.title}
                  </h3>
                </div>

                <p className="mt-2.5 max-w-[540px] pl-4 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:pl-5 sm:text-[15px]">
                  {principle.description}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={fadeUpVariants}
          className="mt-14 grid grid-cols-1 gap-8 border-t border-[var(--color-border-subtle)] pt-10 sm:mt-20 sm:grid-cols-3 sm:gap-10 sm:pt-12"
        >
          {workFormatMarkers.map((marker) => (
            <div key={marker.id}>
              <div className="tabular-nums font-accent font-normal text-3xl text-[var(--color-text-primary)] sm:text-4xl">
                {marker.value}
              </div>
              <p className="mt-1.5 text-sm text-[var(--color-text-secondary)]">
                {marker.label}
              </p>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  )
}
