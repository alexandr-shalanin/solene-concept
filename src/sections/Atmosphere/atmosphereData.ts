/**
 * Atmosphere — copy and data for the floating glass cards.
 *
 * Everything visible inside the two cards lives here so the section stays a
 * layout-only concern.
 */

export type StillnessWeek = {
  id: string
  label: string
  /** Bar height as a percentage of the chart column. */
  value: number
  /** The current week gets the lime accent. */
  highlight?: boolean
}

export type GroundingRitual = {
  id: string
  label: string
  time: string
  /** Completed rituals show a lime dot, the rest a neutral one. */
  done: boolean
}

export const atmospherePortrait = {
  src: '/images/atmosphere-portrait.webp',
  alt: 'Soft sunlit portrait of a person resting in quiet morning light',
}

export const weeklyStillness = {
  title: 'Weekly Stillness',
  status: 'Steady',
  score: '88%',
  caption: 'Restorative pace',
  weeks: [
    { id: 'w1', label: 'W1', value: 52 },
    { id: 'w2', label: 'W2', value: 64 },
    { id: 'w3', label: 'W3', value: 74 },
    { id: 'now', label: 'Now', value: 88, highlight: true },
  ] satisfies StillnessWeek[],
}

export const todaysGrounding = {
  title: "Today's Grounding",
  rituals: [
    { id: 'breathwork', label: 'Morning breathwork', time: '10 min', done: true },
    { id: 'walk', label: 'Quiet walk outside', time: '25 min', done: true },
    { id: 'wind-down', label: 'Evening wind-down', time: '21:00', done: false },
  ] satisfies GroundingRitual[],
  footerLabel: 'Next gentle check-in',
  footerValue: 'In 3 hours',
}
