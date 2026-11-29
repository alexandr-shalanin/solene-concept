import { JournalIndex } from '@/sections/JournalPage'

/**
 * Journal page — a compact editorial index.
 *
 * One featured essay above a hairline-only list of notes; any article opens
 * in a calm reading sheet without leaving the page.
 */
export function JournalPage() {
  return (
    <div className="bg-[var(--color-bg-page)]">
      <JournalIndex />
    </div>
  )
}
