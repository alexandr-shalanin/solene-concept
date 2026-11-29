import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { MotionConfig } from 'motion/react'

import { AppLayout } from '@/components/layout/AppLayout'
import { AboutPage } from '@/pages/AboutPage'
import { BookPage } from '@/pages/BookPage'
import { HomePage } from '@/pages/HomePage'
import { JournalPage } from '@/pages/JournalPage'
import { PlaceholderPage } from '@/pages/PlaceholderPage'
import { ProgramsPage } from '@/pages/ProgramsPage'
import { SmoothScrollProvider } from '@/providers/SmoothScrollProvider'

export default function App() {
  return (
    <BrowserRouter>
      <SmoothScrollProvider>
        <MotionConfig reducedMotion="user">
          <Routes>
            <Route element={<AppLayout />}>
              <Route index element={<HomePage />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="programs" element={<ProgramsPage />} />
              <Route path="journal" element={<JournalPage />} />
              <Route path="book" element={<BookPage />} />
              <Route path="*" element={<PlaceholderPage />} />
            </Route>
          </Routes>
        </MotionConfig>
      </SmoothScrollProvider>
    </BrowserRouter>
  )
}
