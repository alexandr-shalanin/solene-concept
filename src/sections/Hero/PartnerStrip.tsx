import type { ReactNode } from 'react'

import { Container } from '@/components/ui'

type Partner = {
  name: string
  icon: ReactNode
}

const iconClassName = 'size-[18px] shrink-0'

/**
 * Quiet, monochrome partner row — illustrative marks plus wordmarks.
 */
const PARTNERS: Partner[] = [
  {
    name: 'Verda',
    icon: (
      <svg viewBox="0 0 18 18" aria-hidden="true" className={iconClassName}>
        <path
          d="M15.5 2.5C8.1 2.8 3.4 7.3 3.4 12.7c0 1.2.3 2.1.8 2.8 6.7.2 11.3-4.4 11.3-13Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    name: 'Lumen',
    icon: (
      <svg
        viewBox="0 0 18 18"
        aria-hidden="true"
        className={iconClassName}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      >
        <circle cx="9" cy="9" r="3.1" fill="currentColor" stroke="none" />
        <path d="M9 1.2v2M9 14.8v2M1.2 9h2M14.8 9h2M3.5 3.5l1.4 1.4M13.1 13.1l1.4 1.4M14.5 3.5l-1.4 1.4M4.9 13.1l-1.4 1.4" />
      </svg>
    ),
  },
  {
    name: 'Nora Care',
    icon: (
      <svg
        viewBox="0 0 18 18"
        aria-hidden="true"
        className={iconClassName}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <circle cx="6.8" cy="9" r="3.5" />
        <circle cx="11.2" cy="9" r="3.5" />
      </svg>
    ),
  },
  {
    name: 'Aurelia',
    icon: (
      <svg
        viewBox="0 0 18 18"
        aria-hidden="true"
        className={iconClassName}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <circle cx="9" cy="9" r="6.8" />
        <circle cx="9" cy="9" r="3.1" />
        <circle cx="9" cy="9" r="0.9" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'Solvay',
    icon: (
      <svg
        viewBox="0 0 18 18"
        aria-hidden="true"
        className={iconClassName}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      >
        <path d="M1.8 10.4c1.8-2.8 3.6-2.8 5.4 0s3.6 2.8 5.4 0 2.7-2.7 3.6-1.4" />
        <path d="M1.8 6.2c1.8-2.8 3.6-2.8 5.4 0s3.6 2.8 5.4 0 2.7-2.7 3.6-1.4" opacity=".55" />
      </svg>
    ),
  },
]

export function PartnerStrip() {
  return (
    <section aria-label="Our partners" className="relative bg-bg-page">
      <Container className="py-10 sm:py-12">
        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-6 sm:gap-x-12 lg:justify-between">
          {PARTNERS.map((partner) => (
            <li
              key={partner.name}
              className="text-text-primary opacity-45 transition-opacity duration-300 hover:opacity-80"
            >
              <div className="flex items-center gap-2.5">
                {partner.icon}
                <span className="font-accent text-[17px] font-normal tracking-[-0.01em]">
                  {partner.name}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
