import { motion } from 'motion/react'

import { MediaFrame, SectionLabel } from '@/components/ui'
import { fadeUpVariants, VIEWPORT_ONCE } from '@/lib/motion'
import { bookingPractitioner, firstSessionGuides } from './bookData'

/**
 * BookingInfo — the calm left column.
 *
 * A quiet headline, three orientation notes in plain type and a compact
 * practitioner card. It sticks alongside the form on wide screens so the
 * context stays visible while a visitor chooses.
 */
export function BookingInfo() {
  return (
    <div className="lg:sticky lg:top-32 lg:col-span-5">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        variants={fadeUpVariants}
      >
        <SectionLabel>Begin Gently</SectionLabel>

        <h1 className="mt-4 font-accent font-normal text-[38px] leading-[1.06] tracking-[-0.025em] text-[var(--color-text-primary)] sm:text-5xl lg:text-[54px]">
          Book your introductory session
        </h1>

        <p className="mt-4 max-w-[420px] text-sm leading-relaxed text-[var(--color-text-secondary)] tabular-nums sm:text-base">
          A calm 45-minute conversation to talk through your week, ask
          questions, and find the pace that fits you best.
        </p>

        <ul className="mt-8 space-y-4 border-t border-[var(--color-border-subtle)] pt-7">
          {firstSessionGuides.map((guide) => (
            <li key={guide.title} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]"
              />
              <div>
                <p className="text-sm font-medium text-[var(--color-text-primary)] tabular-nums">
                  {guide.title}
                </p>
                <p className="mt-0.5 text-sm leading-relaxed text-[var(--color-text-secondary)] tabular-nums">
                  {guide.description}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-9 flex items-center gap-4 border-t border-[var(--color-border-subtle)] pt-7">
          <MediaFrame
            src={bookingPractitioner.avatar.src}
            alt={bookingPractitioner.avatar.alt}
            className="h-14 w-14 shrink-0 rounded-2xl border border-[var(--color-border-subtle)]"
          />

          <div>
            <p className="font-accent text-lg font-normal text-[var(--color-text-primary)]">
              {bookingPractitioner.name}
            </p>
            <p className="text-xs text-[var(--color-text-secondary)]">
              {bookingPractitioner.role}
            </p>
            <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-text-primary)]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]"
              />
              {bookingPractitioner.status}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
