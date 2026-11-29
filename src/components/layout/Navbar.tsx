import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'

import { Button } from '@/components/ui'
import { cn } from '@/lib/cn'
import { EASE_CALM } from '@/lib/motion'

const NAV_LINKS = [
  { label: 'About', to: '/about' },
  { label: 'Programs', to: '/programs' },
  { label: 'Journal', to: '/journal' },
] as const

/** Soft four-petal mark, lime on any surface. */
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

export function Navbar() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  const isHome = pathname === '/'
  const isTransparent = isHome && !scrolled

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY >= 72)

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => window.removeEventListener('scroll', handleScroll)
  }, [pathname])

  useEffect(() => {
    // Route changes (including browser back/forward) must dismiss the menu.
    // oxlint-disable-next-line react/set-state-in-effect
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    const desktopQuery = window.matchMedia('(min-width: 768px)')
    const handleDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMenuOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    desktopQuery.addEventListener('change', handleDesktop)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      desktopQuery.removeEventListener('change', handleDesktop)
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4 sm:top-6">
      <div className="relative mx-auto max-w-[960px]">
        <nav
          aria-label="Primary"
          className={cn(
            'flex h-14 items-center justify-between rounded-full px-3 transition-all duration-500 sm:h-[60px] sm:px-4',
            isTransparent
              ? 'border border-white/20 bg-[#121312]/25 text-text-inverse shadow-[0_18px_50px_-28px_rgba(0,0,0,0.55)] backdrop-blur-xl'
              : 'glass-light soft-shadow border-black/[0.07] text-text-primary',
          )}
        >
          <Link
            to="/"
            className="flex items-center gap-2 rounded-full py-1 pl-1.5 pr-2 transition-opacity duration-300 hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
          >
            <BrandMark />
            <span className="font-accent text-xl font-normal tracking-[-0.02em]">
              Solene
            </span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  cn(
                    'rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-300',
                    isTransparent
                      ? 'text-text-inverse/75 hover:bg-white/[0.08] hover:text-text-inverse'
                      : 'text-text-secondary hover:bg-black/[0.04] hover:text-text-primary',
                    isActive &&
                      (isTransparent
                        ? 'bg-white/10 text-text-inverse'
                        : 'bg-black/[0.05] text-text-primary'),
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <Button
              as="link"
              to="/book"
              variant="accent"
              size="sm"
              className="hidden sm:inline-flex"
            >
              Get Started
            </Button>

            <button
              ref={menuButtonRef}
              type="button"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
              className={cn(
                'grid size-10 place-items-center rounded-full transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-transparent md:hidden',
                isTransparent
                  ? 'text-text-inverse hover:bg-white/10'
                  : 'text-text-primary hover:bg-black/[0.05]',
              )}
            >
              {menuOpen ? (
                <X aria-hidden="true" className="size-5" strokeWidth={1.75} />
              ) : (
                <Menu aria-hidden="true" className="size-5" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {menuOpen ? (
            <motion.div
              id="mobile-navigation"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.3, ease: EASE_CALM }}
              className="absolute inset-x-0 top-[calc(100%+10px)] origin-top md:hidden"
            >
              <div
                className={cn(
                  'rounded-[24px] p-3',
                  isTransparent
                    ? 'border border-white/15 bg-[#121312]/55 text-text-inverse shadow-[0_24px_60px_-28px_rgba(0,0,0,0.55)] backdrop-blur-xl'
                    : 'glass-light soft-shadow border-black/[0.07] text-text-primary',
                )}
              >
                <nav
                  aria-label="Mobile"
                  className="flex flex-col gap-0.5"
                >
                  {NAV_LINKS.map((link) => (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      onClick={closeMenu}
                      className={({ isActive }) =>
                        cn(
                          'relative rounded-2xl px-4 py-3 text-[15px] font-medium transition-colors duration-300',
                          isTransparent
                            ? 'text-text-inverse/80 hover:bg-white/[0.08] hover:text-text-inverse'
                            : 'text-text-secondary hover:bg-black/[0.04] hover:text-text-primary',
                          isActive &&
                            (isTransparent
                              ? 'bg-white/10 text-text-inverse'
                              : 'bg-black/[0.05] text-text-primary'),
                        )
                      }
                    >
                      {link.label}
                    </NavLink>
                  ))}
                </nav>

                <Button
                  as="link"
                  to="/book"
                  variant="accent"
                  size="md"
                  onClick={closeMenu}
                  className="mt-3 w-full"
                >
                  Get Started
                </Button>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  )
}
