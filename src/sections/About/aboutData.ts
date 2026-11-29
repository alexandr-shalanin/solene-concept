/**
 * About — copy for the compact editorial page.
 *
 * The page stays a layout-only concern: the intro, philosophy, principles,
 * working-format markers and the founder's note all live here so the type
 * rhythm can be adjusted in one place.
 */

export type AboutPrinciple = {
  id: string
  title: string
  description: string
}

export type WorkFormatMarker = {
  id: string
  value: string
  label: string
}

export const aboutSpace = {
  src: '/images/about-space.webp',
  alt: 'Sunlit minimalist Solene studio with warm natural wood and linen',
}

export const aboutPhilosophy = {
  thesis:
    'We don’t believe well-being should feel like another performance goal.',
  paragraphs: [
    'Most modern care asks you to optimize harder, track more numbers, and fit recovery into the margins of an exhausted week. We built Solene around the opposite idea: real clarity returns when you slow down enough to hear yourself again.',
    'Our practitioners combine evidence-based therapy with grounded daily habits—meeting you in sunlit studio rooms or quiet video sessions, always shaped around your real life rather than a rigid template.',
  ],
}

export const aboutPrinciples: AboutPrinciple[] = [
  {
    id: 'presence',
    title: 'Unhurried presence',
    description:
      'No assembly-line scheduling or rushed wrap-ups. Sessions leave breathing room before and after you speak.',
  },
  {
    id: 'human',
    title: 'Human before metrics',
    description:
      'Numbers can inform a conversation, never replace it. We listen to how your days actually feel.',
  },
  {
    id: 'continuity',
    title: 'Quiet continuity',
    description:
      'Lasting balance rarely comes from dramatic resets. It grows from small, repeatable rituals that stay gentle on hard weeks.',
  },
]

export const workFormatMarkers: WorkFormatMarker[] = [
  {
    id: 'duration',
    value: '45 min',
    label: 'Unhurried first conversation',
  },
  {
    id: 'matching',
    value: '1 : 1',
    label: 'Dedicated practitioner matched to you',
  },
  {
    id: 'setting',
    value: 'Studio & Online',
    label: 'Switch freely as your week shifts',
  },
]

export const founderNote = {
  label: "Founder's Note",
  quote:
    '“Calm isn’t the absence of a full life. It’s having a steady place to return to—so your days feel lived in, not merely survived.”',
  name: 'Dr. Clara Vance',
  role: 'Founder & Lead Clinical Psychologist',
  avatar: {
    src: '/images/specialist-avatar.webp',
    alt: 'Portrait of Dr. Clara Vance, founder of Solene',
  },
}
