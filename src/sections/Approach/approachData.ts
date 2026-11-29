/**
 * Approach — copy for the three opening steps and the editorial FAQ.
 *
 * The section itself stays layout-only: markers, questions and answers all
 * live here so the type scale and rhythm can be adjusted independently.
 */

export type ApproachStep = {
  id: string
  /** Calm word marker — deliberately not a numeric index. */
  marker: string
  title: string
  description: string
}

export type FaqItem = {
  id: string
  question: string
  answer: string
}

export const approachSteps: ApproachStep[] = [
  {
    id: 'conversation',
    marker: 'First',
    title: 'Quiet Conversation',
    description:
      'We begin with an open, unhurried 45-minute session to understand your daily pace, stress patterns, and what calm feels like to you.',
  },
  {
    id: 'rhythm-plan',
    marker: 'Second',
    title: 'Personal Rhythm Plan',
    description:
      'Together with your practitioner, you shape a gentle weekly routine combining therapy, breathwork, and simple grounding habits.',
  },
  {
    id: 'integration',
    marker: 'Third',
    title: 'Steady Integration',
    description:
      'Through soft weekly check-ins and subtle adjustments, calm becomes a natural baseline rather than another item on your list.',
  },
]

export const faqItems: FaqItem[] = [
  {
    id: 'experience',
    question: 'Do I need prior experience with therapy or meditation?',
    answer:
      'Not at all. Most people come to Solene simply feeling stretched thin or mentally noisy. Everything is introduced gradually and adapted to where you are right now.',
  },
  {
    id: 'format',
    question: 'Are sessions held online or in person?',
    answer:
      'Both options are available. You can meet your practitioner in one of our quiet studio spaces or join from home via private video sessions—or switch between the two as your week changes.',
  },
  {
    id: 'duration',
    question: 'How long does a typical program last?',
    answer:
      'There are no rigid lock-in contracts. Many members start with a four-week rhythm reset and continue with bi-weekly check-ins for as long as it feels supportive.',
  },
  {
    id: 'practitioner',
    question: "Can I change my practitioner if the fit doesn't feel right?",
    answer:
      'Yes, effortlessly. Feeling safe and understood is the foundation of our work, so you can switch practitioners at any point with a single message.',
  },
  {
    id: 'first-session',
    question: 'What happens during the first introductory session?',
    answer:
      'It is a calm, zero-pressure conversation. You talk through your current sleep, energy, and daily stressors, and leave with a clear, personalized recommendation—even if you decide not to continue.',
  },
]
