/**
 * Journal — five quiet essays and the filters that organise them.
 *
 * The page stays layout-only: every visible string, date and reading time
 * lives here so the editorial rhythm can change without touching the markup.
 */

export type JournalCategory = 'Rest' | 'Clarity' | 'Rituals'

export type JournalArticle = {
  id: string
  title: string
  excerpt: string
  category: JournalCategory
  readTime: string
  date: string
  author: string
  featured?: boolean
  paragraphs: string[]
}

export const journalFilters = ['All', 'Rest', 'Clarity', 'Rituals'] as const

export type JournalFilter = (typeof journalFilters)[number]

export const featuredJournalImage = {
  src: '/images/about-space.webp',
  alt: 'Sunlit minimalist Solene studio with warm natural wood and linen',
}

export const featuredArticle: JournalArticle = {
  id: 'mental-fatigue',
  title: 'Why Mental Fatigue Rarely Feels Like Tiredness',
  excerpt:
    'Cognitive overload usually arrives disguised as procrastination, irritation, or a sudden inability to care.',
  category: 'Clarity',
  readTime: '5 min read',
  date: 'Nov 2026',
  author: 'Dr. Clara Vance',
  featured: true,
  paragraphs: [
    'Most people recognize physical tiredness long before they name mental fatigue. The body asks to sit down; the mind rarely asks for anything so plainly. Instead, it grows selective. A message you would normally answer in a minute sits unread for two days. A decision you have made a hundred times suddenly feels impossible to make.',
    'What looks like laziness is often a nervous system protecting itself. When the mind has been holding too many open loops—unfinished tasks, half-read threads, decisions deferred—it begins to ration. Attention narrows. Patience thins. Small sounds become personal. The work is still there, but the energy required to approach it no longer arrives on request.',
    'The tell is not exhaustion but distance. You still care about the work; you simply cannot feel the caring. Irritation rises because the gap between what you expect of yourself and what you can summon has become too wide to hide. From the outside it reads as a mood. From the inside it feels like static.',
    'The remedy is rarely more effort. It is closure: fewer open loops, one decision at a time, ten minutes of nothing before the next thing. Mental fatigue does not lift because we push harder. It lifts when the mind is allowed to finish a thought.',
  ],
}

export const journalArticles: JournalArticle[] = [
  featuredArticle,
  {
    id: 'unhurried-evening',
    title: 'The Architecture of an Unhurried Evening',
    excerpt:
      'The hour before sleep is not a leftover. It is a room you build on purpose.',
    category: 'Rest',
    readTime: '4 min read',
    date: 'Nov 2026',
    author: 'Elena Lind',
    paragraphs: [
      'An evening rarely becomes slow by accident. It becomes slow when something in it is deliberately unfinished—a walk without a podcast, a meal without a second screen, a conversation that is allowed to trail off. The absence of input is not empty. It gives the day a shape to settle into.',
      'The most useful buffer is not long. Thirty minutes is enough to signal to the body that the day has a floor. Work closes; the kitchen dims; the phone goes somewhere it cannot be reached without standing up. The point is not ritual for its own sake, but a change in temperature that the nervous system can feel.',
      'Sleep begins before the lights go out. It begins in the small decisions that tell the body it is no longer being evaluated. Even a modest version—tea, a page of something printed, the same lamp each night—works better than an ambitious routine that lasts four days and then becomes another thing to fail at.',
      'What matters is consistency of tone, not perfection of sequence. An unhurried evening is not a performance of calm. It is a boundary drawn gently enough that you can keep crossing it.',
    ],
  },
  {
    id: 'first-screen',
    title: 'Three Minutes of Breath Before the First Screen',
    excerpt:
      'The first input of the day quietly sets the nervous system’s default position.',
    category: 'Rituals',
    readTime: '3 min read',
    date: 'Oct 2026',
    author: 'Dr. Clara Vance',
    paragraphs: [
      'Before the inbox, before the news, before the small bright rectangle that organizes the rest of the morning, there is a choice. It lasts about three minutes, and almost no one takes it.',
      'Breath is useful here not because it is mystical but because it is voluntary. A slow exhalation—longer out than in—settles the parasympathetic branch of the nervous system. Heart rate softens. Attention widens. You arrive in the day rather than being pulled into it.',
      'The practice does not need to be impressive. Sit at the edge of the bed. Breathe in for four, out for six. Do it ten times, or until the urge to reach for the phone loses its urgency. If a thought arrives, let it be a sound in the room and return to the next breath.',
      'Three minutes will not solve a difficult week. But it changes who meets the week. The first screen is no longer the first authority. You are.',
    ],
  },
  {
    id: 'habit-tracking',
    title: 'When Tracking Your Habits Stops Helping',
    excerpt:
      'Measurement is a tool, not a verdict—yet it quietly becomes one.',
    category: 'Clarity',
    readTime: '5 min read',
    date: 'Oct 2026',
    author: 'Marcus Hale',
    paragraphs: [
      'A habit tracker begins as a kindness. It makes invisible effort visible, gives shape to a vague intention, and offers the small satisfaction of a filled square. For a while, that is exactly what it is.',
      'Then the square becomes the point. A missed day stops being information and starts being evidence—of inconsistency, of a character flaw, of a project quietly failing. The practice that was meant to reduce friction now produces a second job: managing the record of the first.',
      'The distinction worth keeping is between attention and surveillance. Attention asks, What is actually happening? Surveillance asks, Am I meeting the standard? One invites adjustment. The other invites shame, and shame is a poor teacher of consistency.',
      'A simple test: if tracking makes the habit easier to return to after a gap, keep it. If it makes the gap harder to forgive, put the tracker down for a week. The habit can survive without the ledger. More often than not, it improves.',
    ],
  },
  {
    id: 'seasonal-pace',
    title: 'Permission to Move at a Seasonal Pace',
    excerpt: 'Energy is not a flat line. It has weather.',
    category: 'Rest',
    readTime: '4 min read',
    date: 'Sep 2026',
    author: 'Elena Lind',
    paragraphs: [
      'We tend to speak about capacity as if it were a fixed number—something we discover once and then owe to everyone. In practice, capacity moves. It rises with sleep, daylight, and a clear calendar; it falls with grief, grey weeks, and the accumulated weight of small unfinished things.',
      'Older rhythms understood this. Work expanded in summer and contracted in winter; meals changed; evenings lengthened. The industrial week flattened those differences into a schedule that assumes the same output in January as in June.',
      'Choosing a seasonal pace is not an argument for doing less forever. It is an argument for matching effort to the actual conditions of your life—for treating a low week as information rather than failure. The same person who cannot concentrate on a dark Tuesday may work with unusual clarity in the first warm week of spring.',
      'Stability, it turns out, is not linearity. It is the ability to keep returning to a rhythm that fits the season you are in. That is a quieter kind of discipline, and a more durable one.',
    ],
  },
]
