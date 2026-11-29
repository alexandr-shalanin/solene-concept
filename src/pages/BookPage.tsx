import { Container } from '@/components/ui'
import { BookingForm, BookingInfo } from '@/sections/BookPage'

/**
 * Book page — the quiet close of the site's journey.
 *
 * A sticky orientation column beside one light card: choose a path, format and
 * time, then step into an in-place confirmation.
 */
export function BookPage() {
  return (
    <div className="bg-[var(--color-bg-page)]">
      <section className="bg-[var(--color-bg-page)] pb-20 pt-32 sm:pb-28 sm:pt-40">
        <Container>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <BookingInfo />
            <BookingForm />
          </div>
        </Container>
      </section>
    </div>
  )
}
