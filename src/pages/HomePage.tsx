import { Approach } from '@/sections/Approach'
import { Atmosphere } from '@/sections/Atmosphere'
import { DailyRhythm } from '@/sections/DailyRhythm'
import { Hero } from '@/sections/Hero'
import { Invitation } from '@/sections/Invitation'
import { Manifesto } from '@/sections/Manifesto'
import { Programs } from '@/sections/Programs'

/**
 * Homepage composition.
 *
 * Sections arrive in later sessions as isolated folders and are slotted in
 * beneath the hero, each reading tokens.css, lib/motion.ts and components/ui.
 */
export function HomePage() {
  return (
    <div className="relative">
      <Hero />
      <Manifesto />
      <DailyRhythm />
      <Programs />
      <Atmosphere />
      <Approach />
      <Invitation />

      {/* Later sessions — section slots go here, in order. */}
    </div>
  )
}
