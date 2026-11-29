import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

import { cn } from '@/lib/cn'
import { EASE_CALM, SPRING_PILL } from '@/lib/motion'

import {
  RHYTHM_BAR_COUNT,
  RHYTHM_PHASE_ORDER,
  RHYTHM_PHASES,
  phaseForBar,
  type RhythmPhaseId,
} from './rhythmData'

/**
 * Numbers swap with a short rise-and-fade. They sit on top of each other in a
 * fixed-height box, so the card never reflows while phases change.
 */
function AnimatedMetric({ value }: { value: string }) {
  return (
    <span className="relative mt-1.5 block h-10 sm:h-14">
      <AnimatePresence initial={false}>
        <motion.span
          key={value}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25, ease: EASE_CALM }}
          className="absolute inset-x-0 top-0 font-sans font-semibold text-4xl leading-none tracking-[-0.03em] tabular-nums text-[var(--color-text-primary)] sm:text-5xl"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

/**
 * Rhythm Check-in — the light card inside the dark island.
 *
 * The 22 capsules act as both a read-out and a shortcut: clicking a bar moves
 * the focus to that third of the day. Keyboard users get the same ability from
 * the labelled phase switcher above.
 */
export function RhythmSimulator({ className }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion()
  const reduced = Boolean(prefersReducedMotion)

  const [activeId, setActiveId] = useState<RhythmPhaseId>('morning')
  const phase = RHYTHM_PHASES[activeId]
  const filledBars = Math.round((phase.fill / 100) * RHYTHM_BAR_COUNT)

  return (
    <div
      className={cn(
        'rounded-[24px] bg-[var(--color-bg-surface)] p-6 text-[var(--color-text-primary)] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)] sm:p-8',
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--color-text-secondary)]">
          Rhythm Check-in
        </h3>

        <div
          role="group"
          aria-label="Time of day"
          className="inline-flex rounded-full bg-[var(--color-bg-subtle)] p-1"
        >
          {RHYTHM_PHASE_ORDER.map((id) => {
            const option = RHYTHM_PHASES[id]
            const isActive = id === activeId

            return (
              <button
                key={id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveId(id)}
                className={cn(
                  'relative isolate flex flex-col items-center rounded-full px-3 py-1.5 text-center transition-colors duration-300 sm:px-4',
                  isActive
                    ? 'text-[var(--color-text-primary)]'
                    : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]',
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="rhythm-phase-pill"
                    transition={SPRING_PILL}
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 rounded-full bg-[var(--color-bg-surface)] shadow-[0_2px_10px_rgba(22,24,22,0.1)]"
                  />
                ) : null}
                <span className="text-[11px] font-medium leading-tight sm:text-xs">
                  {option.label}
                </span>
                <span className="tabular-nums text-[10px] leading-tight opacity-60">
                  {option.time}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-7 grid grid-cols-2 gap-6">
        <div>
          <p className="text-[11px] uppercase tracking-[0.12em] text-[var(--color-text-secondary)]">
            Mental Clarity
          </p>
          <AnimatedMetric value={phase.clarity} />
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.12em] text-[var(--color-text-secondary)]">
            Daily Pause
          </p>
          <AnimatedMetric value={phase.pause} />
        </div>
      </div>

      <div className="mt-7">
        <div className="mb-2.5 flex items-center justify-between gap-4 text-xs text-[var(--color-text-secondary)]">
          <span className="min-w-0 leading-snug">{phase.status}</span>
          <span className="shrink-0 font-medium tabular-nums text-[var(--color-text-primary)]">
            {phase.fill}%
          </span>
        </div>

        <div className="flex h-10 items-center gap-1 sm:h-12 sm:gap-2">
          {Array.from({ length: RHYTHM_BAR_COUNT }, (_, index) => {
            const isFilled = index < filledBars

            return (
              <button
                key={index}
                type="button"
                tabIndex={-1}
                aria-hidden="true"
                onClick={() => setActiveId(phaseForBar(index))}
                className="group h-full min-w-0 flex-1 cursor-pointer focus:outline-none"
              >
                <motion.span
                  animate={{ scaleY: isFilled ? 1 : 0.62 }}
                  transition={{
                    ...SPRING_PILL,
                    delay: reduced ? 0 : index * 0.016,
                  }}
                  className={cn(
                    'block h-full w-full rounded-full transition-colors duration-300',
                    isFilled
                      ? 'bg-[var(--color-accent)]'
                      : 'bg-[#EAE9E3] group-hover:bg-[#E1E2D8]',
                  )}
                />
              </button>
            )
          })}
        </div>
      </div>

      <p aria-live="polite" className="sr-only">
        {`${phase.label}: mental clarity ${phase.clarity}, daily pause ${phase.pause}. ${phase.status}.`}
      </p>
    </div>
  )
}
