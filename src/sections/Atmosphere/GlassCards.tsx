import { useEffect, useState } from 'react'
import type { MotionValue } from 'motion/react'
import { motion, useReducedMotion, useTransform } from 'motion/react'
import { Sun } from 'lucide-react'

import { cn } from '@/lib/cn'
import { EASE_CALM, fadeUpVariants, VIEWPORT_ONCE } from '@/lib/motion'
import {
  todaysGrounding,
  weeklyStillness,
  type GroundingRitual,
  type StillnessWeek,
} from './atmosphereData'

export type GlassCardsProps = {
  /** Scroll progress of the portrait frame, shared with the section. */
  scrollYProgress: MotionValue<number>
}

/** Matches the `md` breakpoint where the cards sit side by side. */
function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(min-width: 768px)')
    const update = () => setIsDesktop(query.matches)

    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  return isDesktop
}

function StillnessChart({ weeks }: { weeks: StillnessWeek[] }) {
  return (
    <div className="mt-5 grid h-28 grid-cols-4 items-end gap-2.5">
      {weeks.map((week, index) => (
        <div key={week.id} className="flex h-full flex-col justify-end gap-1.5">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={{
              duration: 0.9,
              ease: EASE_CALM,
              delay: index * 0.08,
            }}
            style={{ height: `${week.value}%` }}
            className={cn(
              'w-full origin-bottom rounded-xl',
              week.highlight
                ? 'bg-[var(--color-accent)]'
                : 'bg-[#161816]/[0.08]',
            )}
          />
          <span className="text-center text-[11px] text-[var(--color-text-secondary)]">
            {week.label}
          </span>
        </div>
      ))}
    </div>
  )
}

function StillnessCard() {
  return (
    <div className="rounded-[24px] border border-white/75 bg-[#FAF9F6]/72 p-5 text-[var(--color-text-primary)] shadow-[0_24px_60px_-20px_rgba(22,24,22,0.18)] backdrop-blur-2xl sm:p-6">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--color-text-secondary)]">
          {weeklyStillness.title}
        </h3>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/75 px-2.5 py-1 text-[11px] font-medium text-[var(--color-text-primary)]">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]"
          />
          {weeklyStillness.status}
        </span>
      </div>

      <div className="mt-3 flex items-baseline gap-2.5">
        <p className="font-sans text-3xl font-semibold tracking-[-0.03em] tabular-nums sm:text-4xl">
          {weeklyStillness.score}
        </p>
        <span className="text-xs text-[var(--color-text-secondary)]">
          {weeklyStillness.caption}
        </span>
      </div>

      <StillnessChart weeks={weeklyStillness.weeks} />
    </div>
  )
}

function RitualRow({ ritual }: { ritual: GroundingRitual }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/70 bg-white/60 px-3.5 py-3">
      <span className="text-sm text-[var(--color-text-primary)]">
        {ritual.label}
      </span>
      <span className="flex items-center gap-2 text-xs font-medium tabular-nums text-[var(--color-text-secondary)]">
        {ritual.time}
        <span
          aria-hidden="true"
          className={cn(
            'h-2 w-2 rounded-full',
            ritual.done ? 'bg-[var(--color-accent)]' : 'bg-[#161816]/20',
          )}
        />
      </span>
    </div>
  )
}

function GroundingCard() {
  return (
    <div className="rounded-[24px] border border-white/75 bg-[#FAF9F6]/72 p-5 text-[var(--color-text-primary)] shadow-[0_24px_60px_-20px_rgba(22,24,22,0.18)] backdrop-blur-2xl sm:p-6">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--color-text-secondary)]">
          {todaysGrounding.title}
        </h3>
        <Sun
          aria-hidden="true"
          strokeWidth={1.75}
          className="h-4 w-4 text-[var(--color-text-secondary)]"
        />
      </div>

      <div className="mt-4 space-y-2.5">
        {todaysGrounding.rituals.map((ritual) => (
          <RitualRow key={ritual.id} ritual={ritual} />
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-black/[0.06] pt-3 text-xs text-[var(--color-text-secondary)]">
        <span>{todaysGrounding.footerLabel}</span>
        <span className="font-medium tabular-nums text-[var(--color-text-primary)]">
          {todaysGrounding.footerValue}
        </span>
      </div>
    </div>
  )
}

/**
 * Two floating frosted cards over the lower edge of the portrait.
 *
 * Each card drifts at its own pace while the portrait scrolls, which reads as
 * weightlessness. The drift is desktop-only so stacked cards never overlap on
 * a phone, and it is disabled entirely for reduced-motion users. The fade-in
 * lives on an outer wrapper so it never fights the parallax `y` on the inner
 * element.
 */
export function GlassCards({ scrollYProgress }: GlassCardsProps) {
  const reduceMotion = useReducedMotion()
  const isDesktop = useIsDesktop()

  const leftY = useTransform(scrollYProgress, [0, 1], [20, -16])
  const rightY = useTransform(scrollYProgress, [0, 1], [38, -26])

  const parallax = isDesktop && !reduceMotion

  return (
    <div className="relative z-20 mx-auto grid w-full max-w-[880px] grid-cols-1 items-end gap-5 px-4 pb-7 sm:gap-7 sm:px-8 sm:pb-12 md:grid-cols-2">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        variants={fadeUpVariants}
      >
        <motion.div style={{ y: parallax ? leftY : 0 }}>
          <StillnessCard />
        </motion.div>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        variants={fadeUpVariants}
      >
        <motion.div style={{ y: parallax ? rightY : 0 }}>
          <GroundingCard />
        </motion.div>
      </motion.div>
    </div>
  )
}
