import { Link } from 'react-router-dom'
import { motion } from 'motion/react'

import { Button, Container, MediaFrame, SectionLabel } from '@/components/ui'
import { fadeUpVariants, VIEWPORT_ONCE } from '@/lib/motion'
import { founderNote } from './aboutData'

/**
 * FounderNote — a compact dark island closing the About page.
 *
 * A single founder quote, the portrait and signature, then two calm paths
 * into the practice: booking an intro or exploring the programs.
 */
export function FounderNote() {
  return (
    <section className="pb-16 pt-2 sm:pb-24">
      <Container>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={fadeUpVariants}
        >
          <div className="relative overflow-hidden rounded-[28px] bg-[var(--color-bg-dark)] px-6 py-12 text-[var(--color-text-inverse)] sm:rounded-[36px] sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            {/* Atmosphere — a soft crown of light and a barely-there lime veil. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-32 left-1/2 h-[240px] w-[520px] -translate-x-1/2 rounded-full bg-white/[0.06] blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-36 -right-24 h-[220px] w-[400px] rounded-full bg-[var(--color-accent)]/[0.1] blur-[90px]"
            />
            <div aria-hidden="true" className="film-grain" />

            <div className="relative z-10">
              <SectionLabel tone="dark" className="text-[#FAF9F6]/65">
                {founderNote.label}
              </SectionLabel>

              <blockquote className="mt-6 max-w-[840px] font-accent font-normal text-2xl leading-[1.2] tracking-[-0.02em] text-[#FAF9F6] sm:text-3xl lg:text-[38px]">
                {founderNote.quote}
              </blockquote>

              <div className="mt-10 flex flex-col justify-between gap-6 border-t border-white/[0.08] pt-8 md:flex-row md:items-center">
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-white/10">
                    <MediaFrame
                      src={founderNote.avatar.src}
                      alt={founderNote.avatar.alt}
                      className="h-full w-full rounded-none"
                    />
                  </div>

                  <div>
                    <p className="font-accent font-normal text-lg text-[#FAF9F6]">
                      {founderNote.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[#FAF9F6]/60">
                      {founderNote.role}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                  <Button
                    as="link"
                    to="/book"
                    variant="accent"
                    size="md"
                    withArrow
                  >
                    Book Intro Session
                  </Button>

                  <Link
                    to="/programs"
                    className="inline-flex items-center justify-center rounded-full border border-white/[0.14] px-5 py-2.5 text-sm font-medium text-[#FAF9F6]/80 transition-all duration-300 hover:border-white/30 hover:bg-white/[0.04] hover:text-[#FAF9F6]"
                  >
                    Explore Programs
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
