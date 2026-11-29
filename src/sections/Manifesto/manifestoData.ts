/**
 * Manifesto copy, pill assets and the flattening helper used by the section.
 *
 * Edit the paragraph here. Text segments are split into individual words at
 * render time so each word can receive its own scroll-reveal range; pills keep
 * their exact position in the sentence.
 */

export type ManifestoPillData = {
  id: string
  src: string
  alt: string
  /** Short, human description announced by assistive technology. */
  ariaLabel: string
}

export type ManifestoSegment =
  | { type: 'text'; text: string }
  | { type: 'pill'; id: string }

export type ManifestoToken =
  | { type: 'word'; key: string; text: string; emphasis: boolean }
  | { type: 'pill'; key: string; pill: ManifestoPillData }

export const manifestoPills: Record<string, ManifestoPillData> = {
  'pill-1': {
    id: 'pill-1',
    src: '/images/manifesto-pill-1.webp',
    alt: 'Sunlight falling across a quiet morning interior',
    ariaLabel: 'Morning stillness',
  },
  'pill-2': {
    id: 'pill-2',
    src: '/images/manifesto-pill-2.webp',
    alt: 'Two people sharing a gentle guided conversation',
    ariaLabel: 'Guided conversation',
  },
  'pill-3': {
    id: 'pill-3',
    src: '/images/manifesto-pill-3.webp',
    alt: 'Soft greenery in natural daylight',
    ariaLabel: 'Restorative nature',
  },
}

export const manifestoParagraph: ManifestoSegment[] = [
  { type: 'text', text: 'We' },
  { type: 'pill', id: 'pill-1' },
  {
    type: 'text',
    text: 'believe everyone deserves a calm space to pause, heal, and grow.',
  },
  { type: 'pill', id: 'pill-2' },
  {
    type: 'text',
    text: 'Our practitioners guide gentle therapy and restorative',
  },
  { type: 'pill', id: 'pill-3' },
  { type: 'text', text: 'daily rituals shaped around your own pace.' },
]

/** Words rendered in the softer secondary tone for editorial emphasis. */
const EMPHASIS_WORDS = new Set(['calm', 'space', 'own', 'pace'])

function normalizeWord(word: string): string {
  return word.toLowerCase().replace(/[^\p{L}\p{N}'-]/gu, '')
}

/**
 * Flattens segments into an ordered word/pill stream. Words and pills are
 * both counted, so the scroll range covers the whole sentence including the
 * inline photography.
 */
export function buildManifestoTokens(): ManifestoToken[] {
  const tokens: ManifestoToken[] = []
  let wordIndex = 0

  for (const segment of manifestoParagraph) {
    if (segment.type === 'pill') {
      const pill = manifestoPills[segment.id]
      if (!pill) continue

      tokens.push({ type: 'pill', key: `pill-${pill.id}`, pill })
      continue
    }

    for (const word of segment.text.trim().split(/\s+/)) {
      if (!word) continue

      tokens.push({
        type: 'word',
        key: `word-${wordIndex}`,
        text: word,
        emphasis: EMPHASIS_WORDS.has(normalizeWord(word)),
      })
      wordIndex += 1
    }
  }

  return tokens
}
