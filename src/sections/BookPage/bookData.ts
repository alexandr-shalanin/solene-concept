/**
 * Book page — the small set of choices in the intro-session form.
 *
 * Every visible option, date, slot and practitioner detail lives here so the
 * booking rhythm can shift without touching the markup.
 */

export const bookingPaths = [
  'Not sure yet',
  'Personal Therapy',
  'Everyday Balance',
  'Guided Retreats',
] as const

export type BookingPath = (typeof bookingPaths)[number]

export const sessionFormats = [
  { id: 'video', label: 'Online Video' },
  { id: 'studio', label: 'Quiet Studio' },
] as const

export type SessionFormatId = (typeof sessionFormats)[number]['id']

export const bookingDays = [
  { id: 'tue-dec-1', weekday: 'Tue', date: 'Dec 1' },
  { id: 'wed-dec-2', weekday: 'Wed', date: 'Dec 2' },
  { id: 'thu-dec-3', weekday: 'Thu', date: 'Dec 3' },
  { id: 'fri-dec-4', weekday: 'Fri', date: 'Dec 4' },
] as const

export type BookingDay = (typeof bookingDays)[number]
export type BookingDayId = BookingDay['id']

export const bookingTimes = ['09:30', '11:30', '14:00', '17:30'] as const

export type BookingTime = (typeof bookingTimes)[number]

export const firstSessionGuides = [
  {
    title: '45 minutes, zero pressure',
    description: 'No commitment required after your first conversation.',
  },
  {
    title: 'Studio or private video',
    description: 'Choose quiet in-person space or join from home.',
  },
  {
    title: 'Easy to reschedule',
    description: "Adjust or cancel anytime with at least 12 hours' notice.",
  },
] as const

export const bookingPractitioner = {
  name: 'Dr. Clara Vance',
  role: 'Lead Clinical Psychologist',
  status: 'Openings this week',
  avatar: {
    src: '/images/specialist-avatar.webp',
    alt: 'Portrait of Dr. Clara Vance',
  },
} as const

/** Quiet one-line review, e.g. "Wed, Dec 2 at 11:30". */
export function bookingWhenLabel(day: BookingDay, time: string): string {
  return `${day.weekday}, ${day.date} at ${time}`
}
