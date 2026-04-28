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

export default function App() {
  return (
    <main className="overflow-x-hidden w-full max-w-full bg-warm-cream">
      <FilmGrain />
      <FloatingNav />
      <CinematicHero />
      <BentoShowcase />
      <HorizontalGallery />
      <ScaleFadeSequence />
      <ScrubbingText />
      <CardStacking />
      <HorizontalAccordion />
      <InfiniteMarquee />
      <MonumentalFooter />
    </main>
  )
}
