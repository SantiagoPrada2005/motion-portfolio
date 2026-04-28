import { useRef, useEffect, useState, useCallback } from 'react'
import { ReactLenis, useLenis } from 'lenis/react'
import { gsap, ScrollTrigger } from './lib/gsap'
import FilmGrain from './components/ui/FilmGrain'
import FloatingNav from './components/nav/FloatingNav'
import CinematicHero from './components/hero/CinematicHero'
import BentoShowcase from './components/bento/BentoShowcase'
import HorizontalGallery from './components/chapters/HorizontalGallery'
import ScaleFadeSequence from './components/chapters/ScaleFadeSequence'
import CardStacking from './components/chapters/CardStacking'
import HorizontalAccordion from './components/accordion/HorizontalAccordion'
import ScrubbingText from './components/text-reveal/ScrubbingText'
import InfiniteMarquee from './components/marquee/InfiniteMarquee'
import MonumentalFooter from './components/footer/MonumentalFooter'
import ScrollProgress from './components/ui/ScrollProgress'
import CustomCursor from './components/ui/CustomCursor'
import BackToTop from './components/ui/BackToTop'
import LoadingScreen from './components/ui/LoadingScreen'
import ErrorBoundary from './components/ui/ErrorBoundary'

function LenisProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<{ lenis?: ReturnType<typeof useLenis> }>({})

  useLenis((instance) => {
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

export default function App() {
  const [loading, setLoading] = useState(true)
  const handleLoadingComplete = useCallback(() => setLoading(false), [])
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  )

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <>
      {loading && <LoadingScreen onComplete={handleLoadingComplete} />}
      <div style={{ opacity: loading ? 0 : 1, transition: 'opacity 0.5s ease' }}>
        <ReactLenis
          root
          options={{
            lerp: isMobile ? 0.15 : 0.08,
            duration: isMobile ? 0.8 : 1.2,
            autoRaf: false,
            syncTouch: true,
          }}
        >
          <LenisProvider>
            <ErrorBoundary>
              <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[300] focus:px-4 focus:py-2 focus:bg-espresso focus:text-white focus:rounded-full focus:font-sans focus:text-sm focus:outline-none">
                Skip to main content
              </a>
              <main id="main-content" className="overflow-x-hidden w-full max-w-full bg-warm-cream dark:bg-oled-black transition-colors duration-500">
                <CustomCursor />
                <FilmGrain />
                <FloatingNav />
                <ScrollProgress />
                <CinematicHero />
                <BentoShowcase />
                <HorizontalGallery />
                <ScaleFadeSequence />
                <ScrubbingText />
                <CardStacking />
                <HorizontalAccordion />
                <InfiniteMarquee />
                <MonumentalFooter />
                <BackToTop />
              </main>
            </ErrorBoundary>
          </LenisProvider>
        </ReactLenis>
      </div>
    </>
  )
}
