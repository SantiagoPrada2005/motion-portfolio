import { useRef } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import DoubleBezel from '../ui/DoubleBezel'

const CARDS = [
  {
    id: 1,
    colSpan: 'md:col-span-2',
    rowSpan: 'md:row-span-2',
    image: 'https://picsum.photos/seed/furniture-1/800/1000',
    title: 'The Avant Collection',
    subtitle: 'Sculptural seating in wild oak and Tuscan leather',
    aspect: 'aspect-[4/5]',
  },
  {
    id: 2,
    colSpan: 'md:col-span-2',
    rowSpan: 'md:row-span-1',
    image: 'https://picsum.photos/seed/furniture-2/800/600',
    title: 'Material Study',
    subtitle: 'Brushed brass, Nero Marquina marble, hand-rubbed oil finish',
    aspect: 'aspect-[4/3]',
  },
  {
    id: 3,
    colSpan: 'md:col-span-2',
    rowSpan: 'md:row-span-1',
    image: 'https://picsum.photos/seed/furniture-3/800/600',
    title: 'Atelier Process',
    subtitle: 'Sixty hours of hand-finishing per piece, from our workshop to your space',
    aspect: 'aspect-[4/3]',
  },
]

export default function BentoShowcase() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      if (reduced) {
        gsap.set('.bento-card', { y: 0, opacity: 1, scale: 1 })
        return
      }

      gsap.fromTo(
        '.bento-card',
        { y: 80, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.15,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      )
    },
    { scope: sectionRef, dependencies: [reduced], revertOnUpdate: true }
  )

  return (
    <section
      id="collections"
      ref={sectionRef}
      className="py-20 md:py-48 px-6 max-w-7xl mx-auto dark:text-warm-cream"
    >
      <div className="mb-20">
        <span className="inline-block rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-mono font-medium text-warm-gold bg-warm-gold/10 mb-4">
          Collections
        </span>
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-espresso leading-[1.1] max-w-xl">
          Pieces that
          <br />
          Define Space
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 auto-rows-[280px] md:auto-rows-[320px] grid-flow-dense">
        {CARDS.map((card) => (
          <div
            key={card.id}
            className={`bento-card ${card.colSpan} ${card.rowSpan} group cursor-pointer will-change-transform`}
          >
            <DoubleBezel className="h-full">
              <div className="relative h-full overflow-hidden rounded-[calc(2rem-0.75rem)]">
                <img
                  src={card.image}
                  alt={card.title}
                  className={`w-full h-full object-cover ${card.aspect} brightness-90 contrast-110 saturate-75 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105`}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/60 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-serif text-white text-xl md:text-2xl font-semibold mb-1">
                    {card.title}
                  </h3>
                  <p className="font-sans text-white/70 text-sm">{card.subtitle}</p>
                </div>
              </div>
            </DoubleBezel>
          </div>
        ))}
      </div>
    </section>
  )
}
