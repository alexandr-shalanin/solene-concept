import { motion } from 'motion/react'

import { Button, Container, SectionLabel } from '@/components/ui'
import { fadeUpVariants, VIEWPORT_ONCE } from '@/lib/motion'
import { formatAssurances, programsClosing } from './programsPageData'

/**
 * ProgramsClosing — quiet format assurances and the closing invitation.
 *
 * The assurances are plain typographic columns above a hairline; the island
 * is deliberately low: one label, one line and a single accent action.
 */
export function ProgramsClosing() {
  return (
    <section>
      <Container>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={fadeUpVariants}
          className="grid grid-cols-1 gap-8 border-t border-[var(--color-border-subtle)] py-14 sm:py-16 md:grid-cols-3 lg:gap-12"
        >
          {formatAssurances.map((assurance) => (
            <div key={assurance.id}>
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]"
                />
                <h3 className="font-accent font-normal text-xl text-[var(--color-text-primary)]">
                  {assurance.title}
                </h3>
              </div>

              <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                {assurance.description}
              </p>
            </div>
          ))}
        </motion.div>

        <div className="pb-16 pt-4 sm:pb-24">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            variants={fadeUpVariants}
          >
            <div className="relative flex flex-col justify-between gap-8 overflow-hidden rounded-[28px] bg-[var(--color-bg-dark)] px-6 py-10 text-[var(--color-text-inverse)] sm:rounded-[32px] sm:px-12 sm:py-14 md:flex-row md:items-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-28 right-16 h-[220px] w-[380px] rounded-full bg-white/[0.06] blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-32 -left-16 h-[200px] w-[320px] rounded-full bg-[var(--color-accent)]/[0.08] blur-[90px]"
              />
              <div aria-hidden="true" className="film-grain" />

              <div className="relative z-10 max-w-[520px]">
                <SectionLabel tone="dark" className="text-[#FAF9F6]/70">
                  {programsClosing.label}
                </SectionLabel>

                <h3 className="mt-3 font-accent font-normal text-2xl leading-[1.12] tracking-[-0.02em] text-[#FAF9F6] sm:text-3xl lg:text-[36px]">
                  {programsClosing.title}
                </h3>

                <p className="mt-3 text-sm text-[#FAF9F6]/68">
                  {programsClosing.description}
                </p>
              </div>

              <div className="relative z-10 shrink-0">
                <Button as="link" to="/book" variant="accent" size="lg" withArrow>
                  Book Intro Session
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
