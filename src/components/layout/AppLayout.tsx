import { Outlet } from 'react-router-dom'

import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'

/**
 * Global page shell: navigation slot, routed content, footer slot.
 * Navbar and Footer are intentionally empty until their sessions.
 */
export function AppLayout() {
  return (
    <div className="flex min-h-svh flex-col bg-bg-page">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-pill focus:bg-bg-dark focus:px-5 focus:py-2.5 focus:text-sm focus:text-text-inverse"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}
