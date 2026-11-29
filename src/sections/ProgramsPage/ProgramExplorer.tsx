import { useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'

import { Button, Container, MediaFrame, SectionLabel } from '@/components/ui'
import {
  EASE_CALM,
  fadeUpVariants,
  SPRING_PILL,
  VIEWPORT_ONCE,
} from '@/lib/motion'
import { cn } from '@/lib/cn'
import { carePrograms, type ProgramId } from './programsPageData'

/**
 * ProgramExplorer — the interactive heart of the Programs page.
 *
 * A segmented tab strip switches one editorial spread: a 4:3 photograph with
 * a rhythm pill, and the program's copy, inclusions, format and next step.
 * Tabs follow the WAI-ARIA tabs pattern with roving focus.
 */
export function ProgramExplorer() {
  const [activeId, setActiveId] = useState<ProgramId>('therapy')
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  const activeProgram =
    carePrograms.find((program) => program.id === activeId) ?? carePrograms[0]

  if (!activeProgram) return null

  function handleTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    const lastIndex = carePrograms.length - 1
    let nextIndex: number | null = null

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = index === lastIndex ? 0 : index + 1
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = index === 0 ? lastIndex : index - 1
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = lastIndex
    }

    if (nextIndex === null) return

    const nextProgram = carePrograms[nextIndex]
    if (!nextProgram) return

    event.preventDefault()
    setActiveId(nextProgram.id)
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <section className="pb-16 pt-32 sm:pb-24 sm:pt-40">
      <Container>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={fadeUpVariants}
        >
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-[640px]">
              <SectionLabel>Programs &amp; Care</SectionLabel>

              <h1 className="mt-4 font-accent font-normal text-[38px] leading-[1.06] tracking-[-0.025em] text-[var(--color-text-primary)] sm:text-5xl lg:text-[62px]">
                Care shaped around your real week
              </h1>
            </div>

            <p className="max-w-[380px] text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
              Three calm ways to work with Solene—choose the depth and cadence
              that meets you where you are today.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={fadeUpVariants}
        >
          <div
            role="tablist"
            aria-label="Solene care programs"
            className="mt-10 inline-flex max-w-full flex-wrap gap-2 rounded-[24px] border border-[var(--color-border-subtle)] bg-[var(--color-bg-subtle)] p-1.5 sm:mt-14 sm:rounded-full"
          >
            {carePrograms.map((program, index) => {
              const isActive = program.id === activeProgram.id

              return (
                <button
                  key={program.id}
                  ref={(node) => {
                    tabRefs.current[index] = node
                  }}
                  type="button"
                  role="tab"
                  id={`program-tab-${program.id}`}
                  aria-selected={isActive}
                  aria-controls={`program-panel-${program.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveId(program.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={cn(
                    'relative isolate rounded-full px-4 py-2.5 text-[13px] font-medium transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg-subtle)] sm:px-5 sm:text-sm',
                    isActive
                      ? 'text-[var(--color-text-inverse)]'
                      : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]',
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="programs-active-tab"
                      transition={SPRING_PILL}
                      className="absolute inset-0 -z-10 rounded-full bg-[var(--color-bg-dark)]"
                    />
                  ) : null}

                  <span className="relative flex items-center gap-2">
                    {isActive ? (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]"
                      />
                    ) : null}
                    {program.tab}
                  </span>
                </button>
              )
            })}
          </div>
        </motion.div>

        <div className="mt-8 border-t border-[var(--color-border-subtle)] pt-8 sm:mt-10 sm:pt-10">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeProgram.id}
              role="tabpanel"
              id={`program-panel-${activeProgram.id}`}
              aria-labelledby={`program-tab-${activeProgram.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.32, ease: EASE_CALM }}
              className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-[var(--color-bg-subtle)] sm:rounded-[28px] lg:col-span-6">
                <MediaFrame
                  src={activeProgram.image.src}
                  alt={activeProgram.image.alt}
                  className="h-full w-full rounded-none"
                />

                <div aria-hidden="true" className="film-grain" />

                <span className="glass-light absolute bottom-4 left-4 z-10 rounded-full px-4 py-1.5 text-xs font-medium tabular-nums text-[var(--color-text-primary)]">
                  {activeProgram.badge}
                </span>
              </div>

              <div className="flex flex-col items-start lg:col-span-6">
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
                  {activeProgram.tag}
                </p>

                <h2 className="mt-3 font-accent font-normal text-3xl leading-[1.1] tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-4xl lg:text-[42px]">
                  {activeProgram.title}
                </h2>

                <p className="mt-4 max-w-[520px] text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
                  {activeProgram.description}
                </p>

                <ul className="mt-7 w-full space-y-3 border-t border-[var(--color-border-subtle)] pt-6">
                  {activeProgram.included.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]"
                      />
                      <span className="text-sm leading-relaxed text-[var(--color-text-primary)] sm:text-[15px]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex w-full flex-wrap items-center justify-between gap-4 border-t border-[var(--color-border-subtle)] pt-6">
                  <div className="flex flex-wrap gap-6">
                    <div>
                      <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
                        Format
                      </p>
                      <p className="mt-1 text-sm tabular-nums text-[var(--color-text-primary)]">
                        {activeProgram.format}
                      </p>
                    </div>

                    <div>
                      <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
                        Pace
                      </p>
                      <p className="mt-1 text-sm tabular-nums text-[var(--color-text-primary)]">
                        {activeProgram.pace}
                      </p>
                    </div>
                  </div>

                  <Button
                    as="link"
                    to="/book"
                    variant="dark"
                    size="md"
                    withArrow
                  >
                    Start This Path
                  </Button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </section>
  )
}
