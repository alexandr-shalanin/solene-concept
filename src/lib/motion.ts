import type { Transition, Variants, ViewportOptions } from 'motion/react'

/**
 * Solene — a single source of truth for motion.
 *
 * Sections should import these presets rather than defining their own timing.
 * `MotionConfig reducedMotion="user"` handles the accessibility fallback.
 */

/** Organic, calm deceleration — no snap, no bounce. */
export const EASE_CALM: [number, number, number, number] = [0.22, 1, 0.36, 1]

/** Soft spring for cards, islands and large surfaces. */
export const SPRING_SOFT: Transition = {
  type: 'spring',
  stiffness: 180,
  damping: 24,
  mass: 0.9,
}

/** Tighter spring for photo pills and rhythm strips. */
export const SPRING_PILL: Transition = {
  type: 'spring',
  stiffness: 260,
  damping: 28,
}

/** Reveal once when ~20% of the element is in view. */
export const VIEWPORT_ONCE: ViewportOptions = {
  once: true,
  amount: 0.2,
}

/** Gentle rise-and-fade used by most section intros. */
export const fadeUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: EASE_CALM,
    },
  },
}
