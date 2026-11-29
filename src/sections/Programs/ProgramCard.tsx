import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

import { MediaFrame } from '@/components/ui'
import type { Program } from './programsData'

type ProgramCardProps = {
  program: Program
}

const cardTransition =
  'transition-all duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]'

const imageZoom =
  'transition-all duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]'

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-text-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg-page)]'

/** Double diagonal arrow: one slides out, one slides in on card hover. */
function DiagonalArrow({ size = 18 }: { size?: number }) {
  return (
    <span
      aria-hidden="true"
      className="relative inline-flex h-full w-full items-center justify-center overflow-hidden"
    >
      <ArrowUpRight
        size={size}
        strokeWidth={1.75}
        className="absolute inset-0 m-auto translate-x-0 translate-y-0 opacity-100 transition-all duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-[150%] group-hover:translate-x-[150%] group-hover:opacity-0"
      />
      <ArrowUpRight
        size={size}
        strokeWidth={1.75}
        className="absolute inset-0 m-auto -translate-x-[150%] translate-y-[150%] opacity-0 transition-all duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
      />
    </span>
  )
}

/**
 * Wave that closes the photo into the lime card body. Used as a `clip-path`
 * on the photo itself (rather than a lime overlay above it) so the lifted card
 * and the zooming image can never reveal a seam between two layers.
 *
 * Normalised from the original 400 × 360 viewBox for `objectBoundingBox`.
 */
const accentPhotoPath =
  'M0 0 L1 0 L1 0.5556 C0.91 0.6167 0.875 0.8972 0.76 0.8889 C0.625 0.8778 0.6 0.7083 0.515 0.7167 C0.425 0.7278 0.385 0.8778 0.265 0.85 C0.09 0.8111 0.11 0.5722 0 0.5556 Z'

function LightCard({ program }: ProgramCardProps) {
  return (
    <Link
      to="/programs"
      className={`group flex h-full w-full min-h-[470px] flex-col justify-between rounded-[28px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-6 soft-shadow sm:min-h-[520px] sm:p-7 ${cardTransition} hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-24px_rgba(22,24,22,0.14)] ${focusRing}`}
    >
      <div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
            {program.tag}
          </span>
          <span className="flex size-10 items-center justify-center overflow-hidden rounded-full bg-[var(--color-bg-subtle)] text-[var(--color-text-primary)] transition-all duration-500 group-hover:bg-[var(--color-bg-dark)] group-hover:text-[var(--color-text-inverse)]">
            <DiagonalArrow />
          </span>
        </div>

        <h3 className="mt-5 font-accent text-2xl font-normal leading-[1.18] tracking-[-0.015em] text-[var(--color-text-primary)] sm:text-[26px]">
          {program.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
          {program.description}
        </p>
      </div>

      <div className="mt-7 aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-[var(--color-bg-subtle)]">
        <MediaFrame
          src={program.image.src}
          alt={program.image.alt}
          className="h-full w-full rounded-[20px]"
          imgClassName={imageZoom}
        />
      </div>
    </Link>
  )
}

function AccentCard({ program }: ProgramCardProps) {
  const clipId = `accent-photo-clip-${program.id}`

  return (
    <Link
      to="/programs"
      className={`group relative flex h-full w-full min-h-[470px] flex-col justify-end overflow-hidden rounded-[28px] bg-[var(--color-accent)] text-[var(--color-accent-ink)] shadow-[0_24px_56px_-22px_rgba(142,175,24,0.35)] sm:min-h-[520px] ${cardTransition} hover:-translate-y-1.5 ${focusRing}`}
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute h-0 w-0"
      >
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d={accentPhotoPath} />
          </clipPath>
        </defs>
      </svg>

      <div
        className="relative min-h-[300px] w-full flex-1 bg-[var(--color-accent)] sm:min-h-[330px]"
        style={{ clipPath: `url(#${clipId})` }}
      >
        <MediaFrame
          src={program.image.src}
          alt={program.image.alt}
          className="absolute inset-0 h-full w-full rounded-none"
          imgClassName={imageZoom}
        />
      </div>

      <div className="relative z-10 px-6 pb-6 pt-2 sm:px-7 sm:pb-7">
        <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-accent-ink)]/65">
          {program.tag}
        </span>
        <div className="mt-2 flex items-end justify-between gap-4">
          <h3 className="max-w-[230px] font-accent text-2xl font-normal leading-[1.15] tracking-[-0.015em] text-[var(--color-accent-ink)] sm:text-[26px]">
            {program.title}
          </h3>
          <span className="flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[var(--color-bg-surface)] text-[var(--color-accent-ink)] shadow-sm transition-all duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105">
            <DiagonalArrow />
          </span>
        </div>
      </div>
    </Link>
  )
}

export function ProgramCard({ program }: ProgramCardProps) {
  return program.variant === 'accent' ? (
    <AccentCard program={program} />
  ) : (
    <LightCard program={program} />
  )
}
