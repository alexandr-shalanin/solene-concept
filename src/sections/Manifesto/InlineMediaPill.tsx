import {
  motion,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from 'motion/react'

import { MediaFrame } from '@/components/ui'
import { cn } from '@/lib/cn'

export type InlineMediaPillProps = {
  src: string
  alt: string
  ariaLabel: string
  /** Paragraph scroll progress shared with every word. */
  progress: MotionValue<number>
  /** This pill's slice of the paragraph progress. */
  range: [number, number]
}

/**
 * A static photograph set directly into the manifesto line. It only fades in
 * with the paragraph; it is not interactive and never changes the layout.
 */
export function InlineMediaPill({
  src,
  alt,
  ariaLabel,
  progress,
  range,
}: InlineMediaPillProps) {
  const prefersReducedMotion = useReducedMotion()
  const scrollOpacity = useTransform(progress, range, [0.65, 1])

  return (
    <motion.span
      aria-label={ariaLabel}
      style={{ opacity: prefersReducedMotion ? 1 : scrollOpacity }}
      className={cn(
        'mx-1.5 inline-flex h-[30px] w-[64px] -translate-y-[0.06em] items-center overflow-hidden rounded-full border border-black/[0.06] align-middle sm:mx-2.5 sm:h-[42px] sm:w-[92px] lg:h-[52px] lg:w-[112px]',
      )}
    >
      <MediaFrame
        src={src}
        alt={alt}
        className="h-full w-full rounded-full [&>[role=img]]:min-h-full [&>[role=img]]:gap-0 [&>[role=img]]:p-0 [&>[role=img]>span]:hidden"
      />
    </motion.span>
  )
}
