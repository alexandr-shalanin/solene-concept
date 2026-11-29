import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'

import { Button } from '@/components/ui'
import { EASE_CALM } from '@/lib/motion'
import type { JournalArticle } from './journalData'

type ArticleReaderSheetProps = {
  article: JournalArticle | null
  onClose: () => void
}

/**
 * ArticleReaderSheet — the reading surface for a single journal essay.
 *
 * Slides in from the right above the page. The article body scrolls natively
 * and opts out of Lenis with `data-lenis-prevent`, so the wheel moves the essay
 * rather than the page behind it.
 */
export function ArticleReaderSheet({
  article,
  onClose,
}: ArticleReaderSheetProps) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const isOpen = article !== null

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null

    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 60)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      window.clearTimeout(focusTimer)
      previousFocus?.focus()
    }
  }, [isOpen, onClose])

  return (
    <>
      <AnimatePresence>
        {article ? (
          <motion.div
            key="journal-reader-backdrop"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE_CALM }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-[#121312]/35 backdrop-blur-sm"
          />
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {article ? (
          <motion.aside
            key="journal-reader-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="journal-reader-title"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: EASE_CALM }}
            className="fixed top-0 right-0 bottom-0 z-[61] flex w-full max-w-[660px] flex-col border-l border-[var(--color-border-subtle)] bg-[var(--color-bg-page)] shadow-2xl"
          >
            <div className="flex shrink-0 items-center justify-between border-b border-[var(--color-border-subtle)] px-6 py-5 sm:px-10">
              <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.12em] text-[var(--color-text-muted)] tabular-nums">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]"
                />
                <span>{article.category}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
              </div>

              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close article"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border-subtle)] text-[var(--color-text-primary)] transition-all duration-300 hover:border-black/20 hover:bg-[var(--color-bg-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg-page)]"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>

            <div
              data-lenis-prevent
              className="flex-1 overflow-y-auto overscroll-contain px-6 py-8 sm:px-10 sm:py-10"
            >
              <article className="mx-auto w-full max-w-[540px]">
                <h2
                  id="journal-reader-title"
                  className="font-accent font-normal text-3xl leading-[1.12] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-4xl"
                >
                  {article.title}
                </h2>

                <p className="mt-3 text-xs text-[var(--color-text-muted)] tabular-nums">
                  {article.author} · {article.date}
                </p>

                <div className="mt-8 space-y-5 text-[15px] leading-[1.78] text-[var(--color-text-secondary)] sm:text-base">
                  {article.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-10 flex flex-col justify-between gap-4 border-t border-[var(--color-border-subtle)] pt-8 sm:flex-row sm:items-center">
                  <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    Want to explore this in a 1:1 session?
                  </p>

                  <Button
                    as="link"
                    to="/book"
                    variant="accent"
                    size="sm"
                    withArrow
                    className="shrink-0"
                  >
                    Book Intro Session
                  </Button>
                </div>
              </article>
            </div>
          </motion.aside>
        ) : null}
      </AnimatePresence>
    </>
  )
}
