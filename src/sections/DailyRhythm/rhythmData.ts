/**
 * Data for the Daily Rhythm island.
 *
 * Three gentle checkpoints across a day. Values are static on purpose: the
 * simulator only changes which phase is in focus, never invents live data.
 */

export const RHYTHM_PHASE_ORDER = ['morning', 'midday', 'evening'] as const

export type RhythmPhaseId = (typeof RHYTHM_PHASE_ORDER)[number]

export type RhythmPhase = {
  id: RhythmPhaseId
  /** Short tab label. */
  label: string
  /** Indicative time of the check-in, shown under the label. */
  time: string
  /** Primary metric, percentage string keeps the big numeral stable. */
  clarity: string
  /** Secondary metric — a pause length. */
  pause: string
  /** One calm sentence describing the phase. */
  status: string
  /** Share of the 22-capsule bar that lights up. */
  fill: number
}

export const RHYTHM_PHASES: Record<RhythmPhaseId, RhythmPhase> = {
  morning: {
    id: 'morning',
    label: 'Morning',
    time: '07:30',
    clarity: '84%',
    pause: '15 min',
    status: 'Gentle breathwork & intention setting',
    fill: 68,
  },
  midday: {
    id: 'midday',
    label: 'Midday',
    time: '13:30',
    clarity: '92%',
    pause: '25 min',
    status: 'Focused flow with mindful reset',
    fill: 86,
  },
  evening: {
    id: 'evening',
    label: 'Evening',
    time: '21:00',
    clarity: '76%',
    pause: '40 min',
    status: 'Screen wind-down & nervous system rest',
    fill: 54,
  },
}

/** Number of capsules in the segmented rhythm bar. */
export const RHYTHM_BAR_COUNT = 22

export const RHYTHM_TAGS = [
  'Mindfulness',
  'Guided Therapy',
  'Breathwork',
  'Evening Rest',
] as const

export const RHYTHM_SPECIALIST = {
  name: 'Dr. Clara Vance',
  role: 'Lead Clinical Psychologist · 12 yrs',
  avatar: '/images/specialist-avatar.webp',
} as const

export const RHYTHM_SCENES = [
  {
    src: '/images/rhythm-scene-1.webp',
    alt: 'Calm counseling session in warm natural light',
  },
  {
    src: '/images/rhythm-scene-2.webp',
    alt: 'Morning mindful movement practice',
  },
] as const

/**
 * Direct bar interaction: the left third maps to Morning, the middle to
 * Midday, the right third to Evening.
 */
export function phaseForBar(index: number): RhythmPhaseId {
  const third = RHYTHM_BAR_COUNT / 3
  if (index < third) return 'morning'
  if (index < third * 2) return 'midday'
  return 'evening'
}
