import { ProgramExplorer, ProgramsClosing } from '@/sections/ProgramsPage'

/**
 * Programs page — a compact interactive overview.
 *
 * The explorer holds all three care directions in one calm spread; the closing
 * assures the practical terms and offers a 45-minute intro conversation.
 */
export function ProgramsPage() {
  return (
    <div className="bg-[var(--color-bg-page)]">
      <ProgramExplorer />
      <ProgramsClosing />
    </div>
  )
}
