import { useCallback, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'

import { Container, MediaFrame, SectionLabel } from '@/components/ui'
import {
  EASE_CALM,
  SPRING_PILL,
  VIEWPORT_ONCE,
  fadeUpVariants,
} from '@/lib/motion'
import { cn } from '@/lib/cn'
import { ArticleReaderSheet } from './ArticleReaderSheet'
import {
  featuredArticle,
  featuredJournalImage,
  journalArticles,
  journalFilters,
  type JournalArticle,
  type JournalFilter,
} from './journalData'

/**
 * JournalIndex — the compact editorial index.
 *
 * One featured split under a quiet topic filter, then a hairline-only list of
 * notes. Selecting any article opens the reading sheet without leaving /journal.
 */
export function JournalIndex() {
  const [activeFilter, setActiveFilter] = useState<JournalFilter>('All')
  const [selectedArticle, setSelectedArticle] = useState<JournalArticle | null>(
    null,
  )

  const closeReader = useCallback(() => setSelectedArticle(null), [])

  const showFeatured =
    activeFilter === 'All' || featuredArticle.category === activeFilter

  const visibleNotes = journalArticles.filter(
    (article) =>
      !article.featured &&
      (activeFilter === 'All' || article.category === activeFilter),
  )

  return (
    <section className="pt-32 pb-20 sm:pt-40 sm:pb-28">
      <Container>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={fadeUpVariants}
        >
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-[620px]">
              <SectionLabel>Journal</SectionLabel>

              <h1 className="mt-4 font-accent font-normal text-[38px] leading-[1.06] tracking-[-0.025em] text-[var(--color-text-primary)] sm:text-5xl lg:text-[62px]">
                Quiet notes on rest and everyday clarity
              </h1>
            </div>

            <p className="max-w-[360px] text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
              Short essays and practical reflections from our
              practitioners—written to be read slowly, never skimmed.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter journal articles by topic"
            className="mt-10 flex flex-wrap items-center gap-2 sm:mt-12"
          >
            {journalFilters.map((filter) => {
              const isActive = filter === activeFilter

              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={cn(
                    'relative isolate inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg-page)] sm:px-5 sm:py-2.5 sm:text-sm',
                    isActive
                      ? 'border-transparent text-[var(--color-text-inverse)]'
                      : 'border-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:border-black/20 hover:text-[var(--color-text-primary)]',
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="journal-filter-pill"
                      transition={SPRING_PILL}
                      className="absolute inset-0 -z-10 rounded-full bg-[var(--color-bg-dark)]"
                    />
                  ) : null}

                  <span
                    aria-hidden="true"
                    className={cn(
                      'h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)] transition-all duration-300',
                      isActive ? 'scale-100 opacity-100' : 'scale-0 opacity-0',
                    )}
                  />

                  <span className="relative">{filter}</span>
                </button>
              )
            })}
          </div>
        </motion.div>

        <AnimatePresence initial={false}>
          {showFeatured ? (
            <motion.button
              key={featuredArticle.id}
              type="button"
              onClick={() => setSelectedArticle(featuredArticle)}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.38, ease: EASE_CALM }}
              className="group mt-10 grid w-full cursor-pointer grid-cols-1 items-center gap-8 border-t border-[var(--color-border-subtle)] pt-10 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--color-bg-page)] sm:mt-12 lg:grid-cols-12 lg:gap-12"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-[24px] bg-[var(--color-bg-subtle)] lg:col-span-6">
                <MediaFrame
                  src={featuredJournalImage.src}
                  alt={featuredJournalImage.alt}
                  className="h-full w-full rounded-none"
                  imgClassName="transition-all duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />

                <div aria-hidden="true" className="film-grain" />
              </div>

              <div className="lg:col-span-6">
                <div className="flex items-center gap-3 text-xs uppercase tracking-[0.12em] text-[var(--color-text-muted)] tabular-nums">
                  <span>Featured</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredArticle.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredArticle.readTime}</span>
                </div>

                <h2 className="mt-4 font-accent font-normal text-3xl leading-[1.12] tracking-[-0.02em] text-[var(--color-text-primary)] transition-colors duration-300 group-hover:text-[var(--color-text-secondary)] sm:text-4xl lg:text-[40px]">
                  {featuredArticle.title}
                </h2>

                <p className="mt-4 max-w-[500px] text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
                  {featuredArticle.excerpt}
                </p>

                <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[var(--color-text-primary)]">
                  Read Essay
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-bg-subtle)] transition-all duration-300 group-hover:bg-[var(--color-accent)]">
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      strokeWidth={1.75}
                    />
                  </span>
                </span>
              </div>
            </motion.button>
          ) : null}
        </AnimatePresence>

        <div className="mt-14 sm:mt-16">
          <AnimatePresence initial={false} mode="popLayout">
            {visibleNotes.map((article) => (
              <motion.div
                key={article.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3, ease: EASE_CALM }}
                className="border-b border-[var(--color-border-subtle)] first:border-t"
              >
                <button
                  type="button"
                  onClick={() => setSelectedArticle(article)}
                  className="group grid w-full cursor-pointer grid-cols-1 items-baseline gap-3 py-6 text-left transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg-page)] md:grid-cols-12 md:items-center md:gap-6 sm:py-7"
                >
                  <div className="flex items-center gap-2.5 text-xs text-[var(--color-text-muted)] tabular-nums md:col-span-3">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)] opacity-70 transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <span className="font-medium uppercase tracking-[0.12em] text-[var(--color-text-secondary)]">
                      {article.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{article.date}</span>
                  </div>

                  <div className="md:col-span-7">
                    <span className="block font-accent text-xl font-normal leading-[1.2] tracking-[-0.015em] text-[var(--color-text-primary)] transition-all duration-300 group-hover:translate-x-1.5 sm:text-2xl lg:text-[26px]">
                      {article.title}
                    </span>

                    <span className="mt-1.5 line-clamp-1 block text-sm text-[var(--color-text-secondary)]">
                      {article.excerpt}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4 text-xs text-[var(--color-text-muted)] tabular-nums md:col-span-2 md:justify-end">
                    <span>{article.readTime}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 text-[var(--color-text-secondary)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--color-text-primary)]"
                      strokeWidth={1.75}
                    />
                  </div>
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </Container>

      <ArticleReaderSheet article={selectedArticle} onClose={closeReader} />
    </section>
  )
}
