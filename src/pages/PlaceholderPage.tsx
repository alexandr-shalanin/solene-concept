import { useLocation } from 'react-router-dom'

import { Button, Container, SectionLabel } from '@/components/ui'

/**
 * Calm light placeholder for routes whose real pages arrive later.
 */
export function PlaceholderPage() {
  const { pathname } = useLocation()

  return (
    <div className="relative flex min-h-svh items-center overflow-hidden py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/4 size-[26rem] rounded-full bg-accent-soft/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 bottom-0 size-[22rem] rounded-full bg-bg-subtle blur-3xl"
      />

      <Container className="relative">
        <div className="max-w-2xl">
          <SectionLabel>Coming soon</SectionLabel>
          <h1 className="mt-6 font-accent-display text-[clamp(2.5rem,6vw,4.5rem)] text-text-primary">
            A quiet corner of Solene is still taking shape.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-text-secondary">
            This page is being prepared with the same care as the rest of the
            experience. In the meantime, return to the beginning and take a
            slow breath.
          </p>
          <p className="mt-4 text-xs uppercase tracking-[0.14em] text-text-secondary">
            Requested path: {pathname}
          </p>

          <div className="mt-9">
            <Button as="link" to="/" variant="accent" withArrow>
              Back to home
            </Button>
          </div>
        </div>
      </Container>
    </div>
  )
}
