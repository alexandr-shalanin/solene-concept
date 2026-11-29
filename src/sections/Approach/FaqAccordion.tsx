import { useId, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Plus } from 'lucide-react'

import { EASE_CALM } from '@/lib/motion'
import { faqItems } from './approachData'

/**
 * FaqAccordion — one question open at a time, animated by height.
 *
 * Rows are separated by hairlines only: no cards, no fills, no shadows. The
 * plus indicator turns into a cross through a 45° rotation.
 */
export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const baseId = useId()

  const toggle = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index))
  }

  return (
    <div>
      {faqItems.map((item, index) => {
        const isOpen = openIndex === index
        const buttonId = `${baseId}-question-${item.id}`
        const panelId = `${baseId}-answer-${item.id}`

        return (
          <div
            key={item.id}
            className={
              index === 0
                ? 'border-b border-t border-[var(--color-border-subtle)]'
                : 'border-b border-[var(--color-border-subtle)]'
            }
          >
            <button
              type="button"
              id={buttonId}
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggle(index)}
              className="group flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left sm:py-6"
            >
              <span className="font-accent text-xl font-normal leading-[1.25] tracking-[-0.01em] text-[var(--color-text-primary)] transition-colors duration-300 group-hover:text-[var(--color-text-secondary)] sm:text-[22px]">
                {item.question}
              </span>

              <span
                aria-hidden="true"
                className={[
                  'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300',
                  isOpen
                    ? 'border-transparent bg-[var(--color-accent)]'
                    : 'border-[var(--color-border-subtle)]',
                ].join(' ')}
              >
                <Plus
                  className={[
                    'h-4 w-4 text-[var(--color-text-primary)] transition-all duration-300',
                    isOpen ? 'rotate-45' : 'rotate-0',
                  ].join(' ')}
                  strokeWidth={1.5}
                />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="panel"
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.38, ease: EASE_CALM }}
                  className="overflow-hidden"
                >
                  <p className="pb-6 pr-8 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-[15px]">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
