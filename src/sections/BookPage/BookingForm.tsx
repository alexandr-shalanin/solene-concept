import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check } from 'lucide-react'

import { Button } from '@/components/ui'
import { cn } from '@/lib/cn'
import { EASE_CALM, fadeUpVariants, SPRING_PILL } from '@/lib/motion'
import {
  bookingDays,
  bookingPaths,
  bookingPractitioner,
  bookingTimes,
  bookingWhenLabel,
  sessionFormats,
  type BookingDayId,
  type BookingPath,
  type BookingTime,
  type SessionFormatId,
} from './bookData'

type FieldErrors = {
  name?: string
  email?: string
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const fieldLabelClasses =
  'mb-2 block text-[13px] font-medium text-[var(--color-text-secondary)]'

const pillFocusClasses =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg-surface)]'

function inputClasses(hasError: boolean) {
  return cn(
    'w-full rounded-2xl border bg-[var(--color-bg-page)] px-4 py-3 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] outline-none transition-all duration-300 focus:bg-[var(--color-bg-surface)]',
    hasError
      ? 'border-[#9A4B3C]/45 focus:border-[#9A4B3C]'
      : 'border-[var(--color-border-subtle)] focus:border-[var(--color-bg-dark)]',
  )
}

/**
 * BookingForm — the interactive right column.
 *
 * Four gentle steps (path, format, time, details) lead into an in-place
 * confirmation. Validation stays client-side and quiet: a short note under the
 * field, a softened border, never a browser alert.
 */
export function BookingForm() {
  const [path, setPath] = useState<BookingPath>(bookingPaths[0])
  const [formatId, setFormatId] = useState<SessionFormatId>(sessionFormats[0].id)
  const [dayId, setDayId] = useState<BookingDayId>(bookingDays[0].id)
  const [time, setTime] = useState<BookingTime>(bookingTimes[0])

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [note, setNote] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [isSubmitted, setIsSubmitted] = useState(false)

  const confirmationRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isSubmitted) confirmationRef.current?.focus()
  }, [isSubmitted])

  const selectedDay =
    bookingDays.find((day) => day.id === dayId) ?? bookingDays[0]
  const selectedFormat =
    sessionFormats.find((format) => format.id === formatId) ?? sessionFormats[0]

  const trimmedName = name.trim()
  const trimmedEmail = email.trim()
  const firstName = trimmedName.split(/\s+/)[0] ?? trimmedName
  const summary = `${bookingWhenLabel(selectedDay, time)} · ${selectedFormat.label}`

  function handleNameChange(event: ChangeEvent<HTMLInputElement>) {
    setName(event.target.value)
    setErrors((current) =>
      current.name ? { ...current, name: undefined } : current,
    )
  }

  function handleEmailChange(event: ChangeEvent<HTMLInputElement>) {
    setEmail(event.target.value)
    setErrors((current) =>
      current.email ? { ...current, email: undefined } : current,
    )
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextErrors: FieldErrors = {}

    if (!trimmedName) {
      nextErrors.name = 'A name helps us greet you properly.'
    }

    if (!trimmedEmail) {
      nextErrors.email = 'We’ll need an email to send your calendar invite.'
    } else if (!emailPattern.test(trimmedEmail)) {
      nextErrors.email = 'This email looks incomplete — please check it once.'
    }

    setErrors(nextErrors)

    if (nextErrors.name || nextErrors.email) return

    setIsSubmitted(true)
  }

  return (
    <div className="lg:col-span-7">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUpVariants}
        className="soft-shadow rounded-[28px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] p-6 sm:rounded-[32px] sm:p-8 lg:p-10"
      >
        <AnimatePresence mode="wait" initial={false}>
          {isSubmitted ? (
            <motion.div
              key="confirmation"
              ref={confirmationRef}
              tabIndex={-1}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: EASE_CALM }}
              className="focus:outline-none"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-accent)] text-[var(--color-accent-ink)]">
                <Check aria-hidden="true" className="h-5 w-5" strokeWidth={2.2} />
              </div>

              <h2 className="mt-6 font-accent font-normal text-3xl leading-[1.1] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-4xl">
                Your quiet space is reserved
              </h2>

              <p className="mt-3 max-w-[460px] text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
                Thank you, {firstName}. We’ve prepared a calendar invite and
                session details for {trimmedEmail}.
              </p>

              <dl className="mt-7 grid grid-cols-1 gap-4 rounded-[20px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-page)] p-5 text-sm tabular-nums sm:grid-cols-2">
                <div>
                  <dt className="text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                    Path
                  </dt>
                  <dd className="mt-1 text-[var(--color-text-primary)]">
                    {path}
                  </dd>
                </div>

                <div>
                  <dt className="text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                    Format
                  </dt>
                  <dd className="mt-1 text-[var(--color-text-primary)]">
                    {selectedFormat.label}
                  </dd>
                </div>

                <div>
                  <dt className="text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                    Date &amp; Time
                  </dt>
                  <dd className="mt-1 text-[var(--color-text-primary)]">
                    {bookingWhenLabel(selectedDay, time)}
                  </dd>
                </div>

                <div>
                  <dt className="text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                    Practitioner
                  </dt>
                  <dd className="mt-1 text-[var(--color-text-primary)]">
                    {bookingPractitioner.name}
                  </dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button as="link" to="/" variant="dark" size="md" withArrow>
                  Return Home
                </Button>

                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className={cn(
                    'cursor-pointer text-sm font-medium text-[var(--color-text-secondary)] transition-colors duration-300 hover:text-[var(--color-text-primary)]',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg-surface)]',
                  )}
                >
                  Change details
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              noValidate
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: EASE_CALM }}
            >
              <p
                id="book-path-label"
                className="mb-3 text-xs font-medium uppercase tracking-[0.12em] text-[var(--color-text-secondary)]"
              >
                What brings you here?
              </p>

              <div
                role="group"
                aria-labelledby="book-path-label"
                className="flex flex-wrap gap-2"
              >
                {bookingPaths.map((option) => {
                  const isActive = option === path

                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setPath(option)}
                      className={cn(
                        'inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 text-[13px] font-medium transition-all duration-300',
                        pillFocusClasses,
                        isActive
                          ? 'border-transparent bg-[var(--color-bg-dark)] text-[var(--color-text-inverse)]'
                          : 'border-[var(--color-border-subtle)] bg-[var(--color-bg-page)] text-[var(--color-text-secondary)] hover:border-black/20 hover:text-[var(--color-text-primary)]',
                      )}
                    >
                      {isActive ? (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]"
                        />
                      ) : null}
                      {option}
                    </button>
                  )
                })}
              </div>

              <div className="mt-7">
                <p
                  id="book-format-label"
                  className="mb-3 text-xs font-medium uppercase tracking-[0.12em] text-[var(--color-text-secondary)]"
                >
                  Session format
                </p>

                <div
                  role="group"
                  aria-labelledby="book-format-label"
                  className="grid grid-cols-2 rounded-full border border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)] p-1"
                >
                  {sessionFormats.map((format) => {
                    const isActive = format.id === formatId

                    return (
                      <button
                        key={format.id}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setFormatId(format.id)}
                        className={cn(
                          'relative isolate cursor-pointer rounded-full px-4 py-2.5 text-[13px] transition-colors duration-300',
                          pillFocusClasses,
                          isActive
                            ? 'font-medium text-[var(--color-text-primary)]'
                            : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]',
                        )}
                      >
                        {isActive ? (
                          <motion.span
                            layoutId="book-format-pill"
                            transition={SPRING_PILL}
                            aria-hidden="true"
                            className="absolute inset-0 -z-10 rounded-full bg-[var(--color-bg-surface)] shadow-[0_2px_10px_-4px_rgba(22,24,22,0.18)]"
                          />
                        ) : null}
                        <span className="relative">{format.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="mt-7">
                <p className="mb-3 text-xs font-medium uppercase tracking-[0.12em] text-[var(--color-text-secondary)]">
                  Preferred time
                </p>

                <div
                  role="group"
                  aria-label="Preferred day"
                  className="grid grid-cols-2 gap-2.5 sm:grid-cols-4"
                >
                  {bookingDays.map((day) => {
                    const isActive = day.id === dayId

                    return (
                      <button
                        key={day.id}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setDayId(day.id)}
                        className={cn(
                          'cursor-pointer rounded-2xl border px-3.5 py-3 text-left transition-all duration-300 tabular-nums',
                          pillFocusClasses,
                          isActive
                            ? 'border-transparent bg-[var(--color-bg-dark)] text-[var(--color-text-inverse)]'
                            : 'border-[var(--color-border-subtle)] bg-[var(--color-bg-page)] text-[var(--color-text-primary)] hover:border-black/20',
                        )}
                      >
                        <span className="block text-[10px] font-medium uppercase tracking-[0.12em] opacity-60">
                          {day.weekday}
                        </span>
                        <span className="mt-0.5 block text-sm font-medium">
                          {day.date}
                        </span>
                      </button>
                    )
                  })}
                </div>

                <div
                  role="group"
                  aria-label="Preferred time slot"
                  className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4"
                >
                  {bookingTimes.map((slot) => {
                    const isActive = slot === time

                    return (
                      <button
                        key={slot}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setTime(slot)}
                        className={cn(
                          'cursor-pointer rounded-2xl border px-3 py-2.5 text-center text-sm transition-all duration-300 tabular-nums',
                          pillFocusClasses,
                          isActive
                            ? 'border-transparent bg-[var(--color-accent)] font-medium text-[var(--color-accent-ink)]'
                            : 'border-[var(--color-border-subtle)] bg-[var(--color-bg-surface)] text-[var(--color-text-secondary)] hover:border-black/25 hover:text-[var(--color-text-primary)]',
                        )}
                      >
                        {slot}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="mt-7 border-t border-[var(--color-border-subtle)] pt-7">
                <p className="mb-4 text-xs font-medium uppercase tracking-[0.12em] text-[var(--color-text-secondary)]">
                  Your details
                </p>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="book-name" className={fieldLabelClasses}>
                      Full name
                    </label>
                    <input
                      id="book-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Alex Mercer"
                      value={name}
                      onChange={handleNameChange}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={
                        errors.name ? 'book-name-error' : undefined
                      }
                      className={inputClasses(Boolean(errors.name))}
                    />
                    {errors.name ? (
                      <p
                        id="book-name-error"
                        className="mt-1.5 text-xs text-[#9A4B3C]"
                      >
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor="book-email" className={fieldLabelClasses}>
                      Email address
                    </label>
                    <input
                      id="book-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="alex@example.com"
                      value={email}
                      onChange={handleEmailChange}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? 'book-email-error' : undefined
                      }
                      className={inputClasses(Boolean(errors.email))}
                    />
                    {errors.email ? (
                      <p
                        id="book-email-error"
                        className="mt-1.5 text-xs text-[#9A4B3C]"
                      >
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="mt-4">
                  <div className="flex items-center justify-between">
                    <label htmlFor="book-note" className={fieldLabelClasses}>
                      Anything you'd like to share?
                    </label>
                    <span className="mb-2 text-[10px] uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                      Optional
                    </span>
                  </div>
                  <textarea
                    id="book-note"
                    name="note"
                    rows={3}
                    placeholder="A brief note on what feels heavy right now, or leave blank..."
                    value={note}
                    onChange={(event) => setNote(event.target.value)}
                    className={cn(
                      inputClasses(false),
                      'resize-none leading-relaxed',
                    )}
                  />
                </div>
              </div>

              <div className="mt-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <p
                  aria-live="polite"
                  className="text-xs text-[var(--color-text-secondary)] tabular-nums"
                >
                  {summary}
                </p>

                <Button
                  as="button"
                  type="submit"
                  variant="accent"
                  size="lg"
                  withArrow
                >
                  Confirm Intro Session
                </Button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
