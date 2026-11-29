import { motion, type Variants } from 'motion/react'

import { Container, SectionLabel } from '@/components/ui'
import { fadeUpVariants, VIEWPORT_ONCE } from '@/lib/motion'
import { approachSteps } from './approachData'
import { FaqAccordion } from './FaqAccordion'

/** Steps arrive one after another, without any card or surface behind them. */
const stepGridVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
}

/**
 * Approach — pure editorial information block.
 *
 * Top: three open typographic columns separated by hairlines.
 * Bottom: a two-column FAQ split with a calm, height-animated accordion.
 * There are no cards, fills, shadows or images in this section.
 */
export function Approach() {
  return (
    <section
      id="approach"
      className="bg-[var(--color-bg-page)] pb-20 pt-12 sm:pb-28 sm:pt-16 lg:pb-36 lg:pt-20"
    >
      <Container>
        {/* Part A — how the process works */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={fadeUpVariants}
          className="max-w-[620px]"
        >
          <SectionLabel>How It Works</SectionLabel>
          <h2 className="mt-4 font-accent text-[34px] font-normal leading-[1.08] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-5xl lg:text-[52px]">
            A unhurried path back to your natural rhythm
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={stepGridVariants}
          className="mt-12 grid grid-cols-1 gap-10 sm:mt-16 md:grid-cols-3 lg:gap-12"
        >
          {approachSteps.map((step) => (
            <motion.article
              key={step.id}
              variants={fadeUpVariants}
              className="border-t border-[var(--color-border-subtle)] pt-6 sm:pt-8"
            >
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-text-secondary)]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]"
                />
                {step.marker}
              </div>

              <h3 className="mt-5 font-accent text-2xl font-normal leading-[1.2] tracking-[-0.015em] text-[var(--color-text-primary)] sm:text-[26px]">
                {step.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-[15px]">
                {step.description}
              </p>
            </motion.article>
          ))}
        </motion.div>

        {/* Part B — editorial FAQ */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={fadeUpVariants}
          className="mt-20 grid grid-cols-1 items-start gap-10 border-t border-[var(--color-border-subtle)] pt-16 sm:mt-28 sm:pt-24 lg:grid-cols-12 lg:gap-16"
        >
          <div className="lg:col-span-5">
            <SectionLabel>Questions</SectionLabel>
            <h3 className="mt-4 font-accent text-3xl font-normal leading-[1.1] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-4xl lg:text-[42px]">
              Everything you might want to know first
            </h3>
            <p className="mt-4 max-w-[380px] text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
              Clear, honest answers about how sessions work, who they are for,
              and how gently you can start.
            </p>
          </div>

          <div className="lg:col-span-7">
            <FaqAccordion />
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
