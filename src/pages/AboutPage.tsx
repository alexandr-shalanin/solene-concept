import { AboutHero, AboutPrinciples, FounderNote } from '@/sections/About'

/**
 * About page — a compact editorial spread.
 *
 * Three quiet blocks: the title and philosophy, the guiding principles and
 * working format, then the founder's note and a gentle next step.
 */
export function AboutPage() {
  return (
    <div className="bg-[var(--color-bg-page)]">
      <AboutHero />
      <AboutPrinciples />
      <FounderNote />
    </div>
  )
}
