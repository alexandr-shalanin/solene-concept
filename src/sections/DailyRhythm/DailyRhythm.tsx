import { motion, type Variants } from 'motion/react'

import { Button, Container, MediaFrame, SectionLabel } from '@/components/ui'
import { fadeUpVariants, VIEWPORT_ONCE } from '@/lib/motion'

import { RhythmSimulator } from './RhythmSimulator'
import { RHYTHM_SCENES, RHYTHM_SPECIALIST, RHYTHM_TAGS } from './rhythmData'

/** The right column drifts in a beat after its simulator card. */
const rightColumnVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

/**
 * Daily Rhythm — a quiet dark island on the light page: one editorial column,
 * one interactive check-in card and two warm process photographs.
 */
export function DailyRhythm() {
  return (
    <section
      aria-labelledby="daily-rhythm-title"
      className="relative overflow-x-clip bg-[var(--color-bg-page)] py-8 sm:py-12"
    >
      <Container>
        <div className="relative overflow-hidden rounded-[28px] bg-[var(--color-bg-dark)] px-6 py-12 text-[var(--color-text-inverse)] sm:rounded-[36px] sm:px-10 sm:py-16 lg:px-14 lg:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 left-1/2 h-[260px] w-[620px] max-w-[140%] -translate-x-1/2 rounded-full bg-white/[0.06] blur-3xl"
          />

          <div className="relative grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left — editorial intro and the practitioner */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <motion.div
                variants={fadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
              >
                <SectionLabel tone="dark" className="text-[#FAF9F6]/70">
                  Daily Rhythm
                </SectionLabel>

                <h2
                  id="daily-rhythm-title"
                  className="mt-5 font-accent font-normal text-3xl leading-[1.1] tracking-[-0.02em] text-[#FAF9F6] sm:text-4xl lg:text-[46px]"
                >
                  Dedicated guidance for lasting calm
                </h2>

                <p className="mt-4 max-w-[420px] text-sm leading-relaxed text-[#FAF9F6]/68 sm:text-base">
                  Our experienced practitioners personalize every session to fit
                  your energy—helping you move gently from morning clarity to
                  deep evening rest.
                </p>

                <ul className="mt-7 flex flex-wrap gap-2">
                  {RHYTHM_TAGS.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-white/[0.1] bg-white/[0.06] px-3.5 py-1.5 text-xs font-medium text-[#FAF9F6]/85"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                variants={fadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                className="mt-10 border-t border-white/[0.08] pt-8"
              >
                <div className="flex items-center gap-4 sm:gap-5">
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-white/10 sm:h-24 sm:w-24">
                    {/* The shared placeholder is sized for wide media; clamp it
                        and drop its caption so the 80px portrait stays clean. */}
                    <MediaFrame
                      src={RHYTHM_SPECIALIST.avatar}
                      alt={RHYTHM_SPECIALIST.name}
                      className="h-full w-full [&>[role=img]]:min-h-full [&>[role=img]>span]:hidden"
                    />
                  </div>

                  <div className="min-w-0">
                    <p className="font-accent font-normal text-xl text-[#FAF9F6]">
                      {RHYTHM_SPECIALIST.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[#FAF9F6]/60">
                      {RHYTHM_SPECIALIST.role}
                    </p>
                    <Button
                      as="link"
                      to="/book"
                      variant="accent"
                      size="sm"
                      withArrow
                      className="mt-3"
                    >
                      Begin Healing
                    </Button>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right — interactive check-in and two process photos */}
            <motion.div
              variants={rightColumnVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="flex flex-col gap-5 sm:gap-6 lg:col-span-7"
            >
              <motion.div variants={fadeUpVariants}>
                <RhythmSimulator />
              </motion.div>

              <motion.div
                variants={fadeUpVariants}
                className="grid flex-1 grid-cols-2 gap-4 sm:gap-5"
              >
                {RHYTHM_SCENES.map((scene) => (
                  <figure
                    key={scene.src}
                    className="group relative aspect-[4/3] overflow-hidden rounded-[22px] border border-white/10 sm:aspect-[16/11]"
                  >
                    <MediaFrame
                      src={scene.src}
                      alt={scene.alt}
                      className="h-full w-full"
                      imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  </figure>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  )
}
