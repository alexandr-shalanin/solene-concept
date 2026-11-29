import { useRef } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from 'motion/react'

import { Button } from '@/components/ui'
import { EASE_CALM, fadeUpVariants } from '@/lib/motion'

import { PartnerStrip } from './PartnerStrip'

const contentVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.35,
      staggerChildren: 0.12,
    },
  },
}

export function Hero() {
  const heroRef = useRef<HTMLElement | null>(null)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const frameScale = useTransform(
    scrollYProgress,
    [0, 0.55],
    [1, prefersReducedMotion ? 1 : 0.94],
  )
  const frameRadius = useTransform(
    scrollYProgress,
    [0, 0.55],
    ['0px', prefersReducedMotion ? '0px' : '32px'],
  )
  const imageBlur = useTransform(
    scrollYProgress,
    [0, 0.35],
    [prefersReducedMotion ? 'blur(0px)' : 'blur(2px)', 'blur(0px)'],
  )
  const imageY = useTransform(
    scrollYProgress,
    [0, 0.35],
    ['0%', prefersReducedMotion ? '0%' : '8%'],
  )
  const bottomFadeOpacity = useTransform(
    scrollYProgress,
    [0, 0.22],
    [1, prefersReducedMotion ? 1 : 0],
  )

  return (
    <>
      <section
        ref={heroRef}
        aria-labelledby="hero-title"
        className="relative overflow-x-clip bg-bg-page"
      >
        <div className="relative min-h-[92svh] lg:h-[96svh] lg:max-h-[980px]">
          <motion.div
            style={{ scale: frameScale, borderRadius: frameRadius }}
            className="relative h-full min-h-[92svh] w-full overflow-hidden bg-bg-dark will-change-transform lg:min-h-0"
          >
            <motion.img
              src="/images/hero-main.webp"
              alt="A lone runner moving along a bright shoreline in soft morning light"
              initial={{ scale: 1.07, opacity: 0.85 }}
              animate={{ scale: 1.02, opacity: 1 }}
              transition={{ duration: 1.1, ease: EASE_CALM }}
              style={{ y: imageY, filter: imageBlur }}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="absolute inset-x-0 -top-[5%] h-[110%] w-full object-cover object-center"
            />

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#121312]/35 via-[#121312]/25 to-[#121312]/20"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_48%,rgba(18,19,18,0.3)_0%,rgba(18,19,18,0.12)_45%,transparent_72%)]"
            />
            <div aria-hidden="true" className="film-grain z-10" />

            <motion.div
              variants={contentVariants}
              initial="hidden"
              animate="visible"
              className="relative z-20 flex min-h-[92svh] flex-col items-center justify-center px-6 pt-16 text-center lg:h-full lg:min-h-0"
            >
              <motion.h1
                id="hero-title"
                variants={fadeUpVariants}
                className="max-w-[780px] font-accent text-[42px] font-normal leading-[1.05] tracking-[-0.025em] text-[#FAF9F6] drop-shadow-[0_2px_24px_rgba(0,0,0,0.18)] sm:text-6xl lg:text-[76px]"
              >
                <span className="block">Together we nurture</span>
                <span className="block">calmer, brighter minds</span>
              </motion.h1>

              <motion.p
                variants={fadeUpVariants}
                className="mt-5 max-w-[490px] text-base font-normal leading-relaxed text-[#FAF9F6]/90 sm:text-lg"
              >
                Gentle therapy, mindful movement, and restorative daily rhythms
                designed to help you slow down and feel grounded.
              </motion.p>

              <motion.div variants={fadeUpVariants} className="mt-8">
                <Button
                  as="link"
                  to="/book"
                  variant="accent"
                  size="lg"
                  withArrow
                >
                  Get Started
                </Button>
              </motion.div>
            </motion.div>

            <motion.div
              aria-hidden="true"
              style={{ opacity: bottomFadeOpacity }}
              className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-32 bg-gradient-to-t from-[#FAF9F6] via-[#FAF9F6]/65 to-transparent sm:h-40"
            />
          </motion.div>
        </div>
      </section>

      <PartnerStrip />
    </>
  )
}
