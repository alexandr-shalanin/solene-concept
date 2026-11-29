import { useState } from 'react'

import { cn } from '@/lib/cn'

export type MediaFrameProps = {
  src: string
  alt: string
  className?: string
  imgClassName?: string
  loading?: 'lazy' | 'eager'
}

function fileNameFromSrc(src: string): string {
  const clean = src.split('?')[0]?.split('#')[0] ?? src
  const name = clean.split('/').filter(Boolean).at(-1)
  return name && name.length > 0 ? name : 'image'
}

/**
 * Image wrapper with an aesthetic fallback.
 * If an asset has not been added to `public/images/` yet, the browser's
 * broken-image icon is replaced by a calm gradient placeholder showing the
 * expected file name.
 */
export function MediaFrame({
  src,
  alt,
  className,
  imgClassName,
  loading = 'lazy',
}: MediaFrameProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const failed = failedSrc === src

  return (
    <div
      className={cn(
        'relative isolate overflow-hidden rounded-card bg-bg-subtle',
        className,
      )}
    >
      {failed ? (
        <div
          role="img"
          aria-label={`${alt} — image placeholder`}
          className="relative flex h-full min-h-[220px] w-full flex-col items-center justify-center gap-3 overflow-hidden bg-[radial-gradient(120%_120%_at_20%_15%,#FFFFFF_0%,#F2F1EC_46%,#ECF8BE_100%)] px-6 py-10 text-center"
        >
          <span
            aria-hidden="true"
            className="absolute -right-10 -top-10 size-36 rounded-full bg-accent/25 blur-2xl"
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-12 -left-8 size-32 rounded-full bg-bg-surface/70 blur-2xl"
          />
          <span className="relative text-[10px] uppercase tracking-[0.2em] text-text-muted">
            Image placeholder
          </span>
          <span className="relative max-w-full break-all font-accent-display text-lg text-text-primary/80">
            {fileNameFromSrc(src)}
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          onError={() => setFailedSrc(src)}
          className={cn('h-full w-full object-cover', imgClassName)}
        />
      )}
    </div>
  )
}
