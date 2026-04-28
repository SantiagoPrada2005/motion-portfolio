import { useRef } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import ButtonInButton from '../ui/ButtonInButton'
import ImageWithFallback from '../ui/ImageWithFallback'

export default function CinematicHero() {
  const containerRef = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      if (reduced) {
        gsap.set(['.hero-h1', '.hero-sub', '.hero-cta', '.hero-img'], {
          y: 0,
          opacity: 1,
          scale: 1,
        })
        return
      }

      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })

      tl.fromTo(
        '.hero-h1',
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 }
      )
        .fromTo(
          '.hero-sub',
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7 },
          '-=0.4'
        )
        .fromTo(
          '.hero-cta',
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.1, duration: 0.6 },
          '-=0.3'
        )
        .fromTo(
          '.hero-img',
          { scale: 0.92, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.2, ease: 'power3.out' },
          '-=0.6'
        )

      gsap.to('.parallax-glow', {
        y: -100,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    },
    { scope: containerRef, dependencies: [reduced], revertOnUpdate: true }
  )

  return (
    <section
      ref={containerRef}
      className="relative min-h-[100dvh] flex flex-col items-center justify-center px-6 py-20 md:py-32 overflow-hidden bg-warm-cream dark:bg-oled-black transition-colors duration-500"
    >
      <div className="absolute inset-0">
        <div className="parallax-glow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-warm-gold/5 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <h1 className="hero-h1 font-serif font-bold text-[clamp(3rem,5vw,5.5rem)] leading-[1.05] text-espresso mb-8">
          Craftsmanship
          <br />
          in Motion
        </h1>
        <p className="hero-sub font-sans text-lg text-espresso/60 dark:text-warm-cream/50 max-w-md mx-auto mb-12 leading-relaxed">
          A curated collection of heirloom furniture where every piece tells
          a story of material, form, and timeless design.
        </p>
        <div className="hero-cta flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <ButtonInButton>Explore the Collection</ButtonInButton>
          <a
            href="#craftsmanship"
            className="font-sans text-espresso/50 hover:text-espresso text-sm font-medium transition-colors duration-500"
          >
            Watch the Film
          </a>
        </div>
      </div>

      <div className="hero-img absolute bottom-0 left-0 right-0 h-[40vh] overflow-hidden opacity-60">
        <div className="absolute inset-0 bg-gradient-to-t from-warm-cream via-transparent to-transparent z-10" />
        <ImageWithFallback
          src="https://picsum.photos/seed/furniture-hero/1920/1080"
          alt=""
          className="w-full h-full object-cover aspect-[16/9] contrast-125 saturate-50 brightness-90"
        />
      </div>
    </section>
  )
}
