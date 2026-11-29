/**
 * Programs page — copy and assets for the three care directions, the shared
 * format assurances and the closing invitation.
 *
 * The explorer stays layout-only: every visible string and image path lives
 * here so the tab panel can be reordered without touching the markup.
 */

export type ProgramId = 'therapy' | 'retreats' | 'balance'

export type CareProgram = {
  id: ProgramId
  /** Label used by the segmented tabs. */
  tab: string
  tag: string
  /** Rhythm pill over the photograph. */
  badge: string
  title: string
  description: string
  image: {
    src: string
    alt: string
  }
  included: string[]
  format: string
  pace: string
}

export type FormatAssurance = {
  id: string
  title: string
  description: string
}

export const carePrograms: CareProgram[] = [
  {
    id: 'therapy',
    tab: 'Personal Therapy',
    tag: 'One-on-one care',
    badge: '50 min · Weekly',
    title: 'Personal Therapy',
    description:
      'Unhurried, confidential sessions with a dedicated clinical practitioner—focused on untangling mental noise, restoring emotional steadiness, and building lasting clarity.',
    image: {
      src: '/images/program-therapy.webp',
      alt: 'Quiet therapy room with two soft chairs facing morning light',
    },
    included: [
      'Dedicated 1:1 practitioner matched to your pace and goals',
      'Flexible weekly or bi-weekly 50-minute studio or video sessions',
      'Gentle reflection notes and simple between-session grounding prompts',
    ],
    format: 'Studio & Online',
    pace: 'Flexible cadence',
  },
  {
    id: 'retreats',
    tab: 'Guided Retreats',
    tag: 'Signature immersion',
    badge: '3–5 days · Small group',
    title: 'Guided Retreats',
    description:
      'Quiet multi-day immersions in sunlit natural settings designed to reset your nervous system—blending mindful movement, restorative breathwork, and spacious silence.',
    image: {
      src: '/images/program-retreats.webp',
      alt: 'Sunlit retreat house surrounded by quiet trees and open sky',
    },
    included: [
      'Intimate groups capped at 10 guests for unhurried personal attention',
      'Daily somatic movement, guided breathwork, and evening stillness',
      'Pre-retreat check-in and two-week integration guide afterward',
    ],
    format: 'Quiet Studio & Nature',
    pace: 'Seasonal dates',
  },
  {
    id: 'balance',
    tab: 'Everyday Balance',
    tag: 'Daily rituals',
    badge: '15–30 min · Daily',
    title: 'Everyday Balance',
    description:
      'A structured yet gentle four-week rhythm reset for sleep, focus, and stress recovery—built to fit cleanly into a real workweek without turning rest into a chore.',
    image: {
      src: '/images/program-balance.webp',
      alt: 'Sunlit desk with a journal, tea, and a calm morning ritual',
    },
    included: [
      'Personal morning, midday, and evening rhythm plan',
      'Bi-weekly 30-minute check-ins to adjust as your energy shifts',
      'Curated audio breathwork and wind-down library',
    ],
    format: 'Online Guided',
    pace: '4-week arc',
  },
]

export const formatAssurances: FormatAssurance[] = [
  {
    id: 'lock-ins',
    title: 'No rigid lock-ins',
    description:
      'Pause, adjust your cadence, or step back anytime with a simple note.',
  },
  {
    id: 'matching',
    title: 'Thoughtful matching',
    description:
      'If the fit with a practitioner ever feels off, we transition you effortlessly.',
  },
  {
    id: 'pricing',
    title: 'Transparent pricing',
    description:
      'Clear per-session and monthly rates shared upfront during your intro talk.',
  },
]

export const programsClosing = {
  label: 'Not Sure Where to Start?',
  title: 'Begin with a quiet 45-minute intro session',
  description:
    'Talk through your current week and leave with a clear, zero-pressure recommendation.',
}
