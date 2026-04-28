import { lazy, Suspense, useRef, useEffect } from 'react'
import { HashRouter, Routes, Route } from 'react-router-dom'
import { ReactLenis, useLenis } from 'lenis/react'
import { gsap, ScrollTrigger } from '../../lib/gsap'
import FilmGrain from '../ui/FilmGrain'
import FloatingNav from '../nav/FloatingNav'
import ScrollProgress from '../ui/ScrollProgress'
import CustomCursor from '../ui/CustomCursor'
import BackToTop from '../ui/BackToTop'
import ErrorBoundary from '../ui/ErrorBoundary'
import PageTransition from './PageTransition'
const HomePage = lazy(() => import('../../pages/HomePage'))
const CollectionPage = lazy(() => import('../../pages/CollectionPage'))
const JournalIndex = lazy(() => import('../../pages/JournalIndex'))
const JournalArticle = lazy(() => import('../../pages/JournalArticle'))
const LookbookPage = lazy(() => import('../../pages/LookbookPage'))
const AtelierPage = lazy(() => import('../../pages/AtelierPage'))
const ContactPage = lazy(() => import('../../pages/ContactPage'))

function LenisProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<{ lenis?: ReturnType<typeof useLenis> }>({})

  useLenis((instance: any) => {
    lenisRef.current.lenis = instance
  })

  useEffect(() => {
    gsap.ticker.lagSmoothing(0)
    const update = (time: number) => {
      lenisRef.current.lenis?.raf(time * 1000)
    }
    gsap.ticker.add(update)
    return () => { gsap.ticker.remove(update) }
  }, [])

  useEffect(() => {
    const lenis = lenisRef.current.lenis
    if (!lenis) return
    const onScroll = () => ScrollTrigger.update()
    lenis.on('scroll', onScroll)
    ScrollTrigger.refresh()
    return () => { lenis.off('scroll', onScroll) }
  }, [])

  return <>{children}</>
}

function AppContent() {
  return (
    <main className="overflow-x-hidden w-full max-w-full bg-warm-cream dark:bg-oled-black transition-colors duration-500" id="main-content">
      <CustomCursor />
      <FilmGrain />
      <FloatingNav />
      <ScrollProgress />
      <BackToTop />

      <Suspense fallback={
        <div className="flex items-center justify-center min-h-screen bg-warm-cream dark:bg-oled-black">
          <div className="w-8 h-8 border-2 border-warm-gold border-t-transparent rounded-full animate-spin" />
        </div>
      }>
        <Routes>
          <Route path="/" element={<PageTransition><HomePage /></PageTransition>} />
          <Route path="/collection/:slug" element={<PageTransition><CollectionPage /></PageTransition>} />
          <Route path="/journal" element={<PageTransition><JournalIndex /></PageTransition>} />
          <Route path="/journal/:slug" element={<PageTransition><JournalArticle /></PageTransition>} />
          <Route path="/lookbook" element={<PageTransition><LookbookPage /></PageTransition>} />
          <Route path="/atelier" element={<PageTransition><AtelierPage /></PageTransition>} />
          <Route path="/contact" element={<PageTransition><ContactPage /></PageTransition>} />
        </Routes>
      </Suspense>
    </main>
  )
}

export default function AppLayout() {
  return (
    <HashRouter>
      <ErrorBoundary>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[300] focus:px-4 focus:py-2 focus:bg-espresso focus:text-white focus:rounded-full focus:font-sans focus:text-sm focus:outline-none"
        >
          Skip to main content
        </a>
        <ReactLenis root options={{ lerp: 0.08, duration: 1.2, autoRaf: false, syncTouch: true }}>
          <LenisProvider>
            <AppContent />
          </LenisProvider>
        </ReactLenis>
      </ErrorBoundary>
    </HashRouter>
  )
}
