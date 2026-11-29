import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'

import { Container, MediaFrame, SectionLabel } from '@/components/ui'
import { fadeUpVariants, VIEWPORT_ONCE } from '@/lib/motion'
import { atmospherePortrait } from './atmosphereData'
import { GlassCards } from './GlassCards'

/**
 * Atmosphere — a quiet pause between the care programs and the closing
 * sections. A tall portrait dissolves into the page from above while two
 * frosted cards float over its lower edge at slightly different scroll speeds.
 */
export function Atmosphere() {
  const frameRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  })

  const portraitY = useTransform(scrollYProgress, [0, 1], [-24, 24])

  return (
    <section
      id="atmosphere"
      className="overflow-x-clip bg-[var(--color-bg-page)] pb-10 pt-12 sm:pb-14 sm:pt-16"
    >
      <Container>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={fadeUpVariants}
          className="relative z-20 flex flex-col items-center text-center"
        >
          <SectionLabel>Our Value</SectionLabel>
          <h2 className="mt-4 max-w-[620px] font-accent text-[34px] font-normal leading-[1.08] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-5xl lg:text-[54px]">
            Personal journeys toward quieter days
          </h2>
          <p className="mt-4 max-w-[460px] text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
            Gentle, unhurried check-ins that help you notice how your mind and
            energy shift over time.
          </p>
        </motion.div>
      </Container>

      <div className="mt-6 w-full sm:mt-8">
        <div
          ref={frameRef}
          className="relative flex min-h-[880px] items-end overflow-hidden sm:min-h-[920px] md:min-h-[640px] lg:min-h-[700px]"
        >
          <motion.div
            style={{ y: reduceMotion ? 0 : portraitY }}
            className="absolute inset-0 h-full w-full scale-[1.08]"
          >
            <MediaFrame
              src={atmospherePortrait.src}
              alt={atmospherePortrait.alt}
              className="h-full w-full rounded-none"
            />
          </motion.div>

          <div aria-hidden="true" className="film-grain z-[5]" />

          {/* Top dissolve: the portrait's upper edge melts into the page. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-40 bg-gradient-to-b from-[var(--color-bg-page)] via-[var(--color-bg-page)]/70 to-transparent sm:h-56"
          />

          {/* Soft dissolve into the light page background below. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-t from-[var(--color-bg-page)] via-[var(--color-bg-page)]/60 to-transparent sm:h-40"
          />

          <GlassCards scrollYProgress={scrollYProgress} />
        </div>
      </div>
    </section>
  )
}
