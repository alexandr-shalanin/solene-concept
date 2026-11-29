import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

export type SectionLabelProps = {
  children: ReactNode
  /** `light` sits on the warm page surface, `dark` on the charcoal island. */
  tone?: 'light' | 'dark'
  className?: string
}

/**
 * Small section indicator: a micro dot plus wide uppercase tracking.
 * Dot is dark on light surfaces and lime on dark ones.
 */
export function SectionLabel({
  children,
  tone = 'light',
  className,
}: SectionLabelProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.14em]',
        tone === 'dark' ? 'text-text-inverse-muted' : 'text-text-secondary',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'size-1.5 shrink-0 rounded-full',
          tone === 'dark' ? 'bg-accent' : 'bg-text-primary',
        )}
      />
      {children}
    </span>
  )
}
