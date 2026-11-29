import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'

import { Container } from '@/components/ui'

const FOOTER_LINKS = [
  { label: 'About', to: '/about' },
  { label: 'Programs', to: '/programs' },
  { label: 'Journal', to: '/journal' },
  { label: 'Book a Session', to: '/book' },
] as const

const partnerIconClassName = 'size-[18px] shrink-0'

type Partner = {
  name: string
  icon: ReactNode
}

/** Fictional wellness partners — same quiet marks as the hero partner strip. */
const PARTNERS: Partner[] = [
  {
    name: 'Verda',
    icon: (
      <svg
        viewBox="0 0 18 18"
        aria-hidden="true"
        className={partnerIconClassName}
      >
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
        className={partnerIconClassName}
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
        className={partnerIconClassName}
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
        className={partnerIconClassName}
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
        className={partnerIconClassName}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      >
        <path d="M1.8 10.4c1.8-2.8 3.6-2.8 5.4 0s3.6 2.8 5.4 0 2.7-2.7 3.6-1.4" />
        <path
          d="M1.8 6.2c1.8-2.8 3.6-2.8 5.4 0s3.6 2.8 5.4 0 2.7-2.7 3.6-1.4"
          opacity=".55"
        />
      </svg>
    ),
  },
]

/** Soft four-petal mark, lime on any surface — mirrors the Navbar mark. */
function BrandMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-[22px] shrink-0 text-accent"
    >
      <g fill="currentColor">
        <path d="M12 12C9.6 9.7 9.6 5 12 2c2.4 3 2.4 7.7 0 10Z" />
        <path
          d="M12 12C9.6 9.7 9.6 5 12 2c2.4 3 2.4 7.7 0 10Z"
          transform="rotate(90 12 12)"
        />
        <path
          d="M12 12C9.6 9.7 9.6 5 12 2c2.4 3 2.4 7.7 0 10Z"
          transform="rotate(180 12 12)"
        />
        <path
          d="M12 12C9.6 9.7 9.6 5 12 2c2.4 3 2.4 7.7 0 10Z"
          transform="rotate(270 12 12)"
        />
      </g>
    </svg>
  )
}

/**
 * Compact, quiet page footer: brand line, fictional partner strip and a
 * copyright row with a gentle back-to-top affordance.
 */
export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-page)] pt-12 pb-8 sm:pt-14 sm:pb-10">
      <Container>
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-[var(--color-text-primary)] transition-opacity duration-300 hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg-page)]"
            >
              <BrandMark />
              <span className="font-accent text-xl font-normal tracking-[-0.02em]">
                Solene
              </span>
            </Link>
            <p className="mt-2 max-w-[300px] text-sm text-[var(--color-text-secondary)]">
              Calm mental wellness &amp; restorative daily rhythms.
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-medium text-[var(--color-text-secondary)]">
              {FOOTER_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="transition-colors duration-300 hover:text-[var(--color-text-primary)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-[var(--color-border-subtle)] pt-7 sm:flex-row sm:items-center">
          <p className="shrink-0 text-[11px] uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
            Trusted alongside
          </p>
          <ul className="flex flex-wrap items-center gap-x-7 gap-y-3">
            {PARTNERS.map((partner) => (
              <li
                key={partner.name}
                className="flex select-none items-center gap-2.5 text-[var(--color-text-primary)] opacity-45 transition-opacity duration-300 hover:opacity-80"
              >
                {partner.icon}
                <span className="font-accent text-[17px] font-normal tracking-[-0.01em]">
                  {partner.name}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-[var(--color-border-subtle)] pt-6 text-xs text-[var(--color-text-muted)] sm:flex-row sm:items-center">
          <p>© 2026 Solene. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a
              href="mailto:hello@solene.care"
              className="transition-colors duration-300 hover:text-[var(--color-text-primary)]"
            >
              hello@solene.care
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="group inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[var(--color-text-secondary)] transition-colors duration-300 hover:text-[var(--color-text-primary)]"
            >
              Back to top
              <ArrowUp
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-all duration-300 group-hover:-translate-y-0.5"
                strokeWidth={1.75}
              />
            </button>
          </div>
        </div>
      </Container>
    </footer>
  )
}
