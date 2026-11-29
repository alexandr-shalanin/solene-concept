export type ProgramVariant = 'light' | 'accent'

export type Program = {
  id: string
  tag: string
  title: string
  description?: string
  image: {
    src: string
    alt: string
  }
  variant: ProgramVariant
}

/**
 * Care programs — copy, assets and the two card treatments.
 * Order matters: light, accent, light — the lime card anchors the middle.
 */
export const programs: Program[] = [
  {
    id: 'personal-therapy',
    tag: 'Personal Care',
    title: 'Personal Therapy',
    description:
      'Thoughtful one-on-one sessions tailored to your emotional pace, clarity, and lasting resilience.',
    image: {
      src: '/images/program-therapy.webp',
      alt: 'Warm personal therapy conversation in daylight',
    },
    variant: 'light',
  },
  {
    id: 'guided-retreats',
    tag: 'Signature',
    title: 'Guided Retreats & Mindful Care',
    image: {
      src: '/images/program-retreats.webp',
      alt: 'Guided mindful retreat in sunlit nature',
    },
    variant: 'accent',
  },
  {
    id: 'everyday-balance',
    tag: 'Daily Rituals',
    title: 'Everyday Balance',
    description:
      'Restorative routines for deeper sleep, mindful breathing, and steady focus throughout the week.',
    image: {
      src: '/images/program-balance.webp',
      alt: 'Calm morning ritual with tea and natural light',
    },
    variant: 'light',
  },
]
