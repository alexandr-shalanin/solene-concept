import { motion } from 'motion/react'

import { Container, SectionLabel } from '@/components/ui'
import { fadeUpVariants, VIEWPORT_ONCE } from '@/lib/motion'
import { ProgramCard } from './ProgramCard'
import { programs } from './programsData'

/**
 * Care Programs — three tall rounded cards: two quiet white flanks and a
 * lime centre card whose photo is shaped by the Solene leaf mask.
 */
export function Programs() {
  return (
    <section
      id="programs"
      className="bg-[var(--color-bg-page)] py-20 sm:py-24 lg:py-32"
    >
      <Container>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={fadeUpVariants}
          className="flex flex-col items-center text-center"
        >
          <SectionLabel>Our Programs</SectionLabel>
          <h2 className="mt-4 max-w-[660px] font-accent text-[34px] font-normal leading-[1.08] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-5xl lg:text-[54px]">
            Gentle care for every stage of your balance
          </h2>
          <p className="mt-4 max-w-[480px] text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
            Explore calm, structured ways to reconnect with your energy—whether
            in one-on-one sessions or quiet daily practice.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 sm:mt-16 lg:grid-cols-3">
          {programs.map((program, index) => (
            <motion.div
              key={program.id}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              variants={fadeUpVariants}
              transition={{ delay: index * 0.1 }}
              className="flex"
            >
              <ProgramCard program={program} />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
