import CinematicHero from '../components/hero/CinematicHero'
import BentoShowcase from '../components/bento/BentoShowcase'
import HorizontalGallery from '../components/chapters/HorizontalGallery'
import ScaleFadeSequence from '../components/chapters/ScaleFadeSequence'
import ScrubbingText from '../components/text-reveal/ScrubbingText'
import CardStacking from '../components/chapters/CardStacking'
import HorizontalAccordion from '../components/accordion/HorizontalAccordion'
import InfiniteMarquee from '../components/marquee/InfiniteMarquee'
import MonumentalFooter from '../components/footer/MonumentalFooter'

export default function HomePage() {
  return (
    <>
      <CinematicHero />
      <BentoShowcase />
      <HorizontalGallery />
      <ScaleFadeSequence />
      <ScrubbingText />
      <CardStacking />
      <HorizontalAccordion />
      <InfiniteMarquee />
      <MonumentalFooter />
    </>
  )
}
