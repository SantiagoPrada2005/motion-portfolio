import { useRef, useEffect } from 'react'
import { gsap } from '../../lib/gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const IMAGES = [
  { src: 'https://picsum.photos/seed/gallery-1/800/600', label: 'Dining Chair No. 4' },
  { src: 'https://picsum.photos/seed/gallery-2/800/600', label: 'Lounge Ottoman' },
  { src: 'https://picsum.photos/seed/gallery-3/800/600', label: 'Side Table Brass' },
  { src: 'https://picsum.photos/seed/gallery-4/800/600', label: 'Floor Lamp Arc' },
  { src: 'https://picsum.photos/seed/gallery-5/800/600', label: 'Coffee Table Nero' },
]

export default function HorizontalGallery() {
  const sectionRef = useRef<HTMLElement>(null)
  const galleryRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return
    const section = sectionRef.current
    const gallery = galleryRef.current
    if (!section || !gallery) return

    const st = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: () => `+=${gallery.scrollWidth - window.innerWidth}`,
      pin: true,
      scrub: 1,
      animation: gsap.to(gallery, {
        x: () => -(gallery.scrollWidth - window.innerWidth),
        ease: 'none',
      }),
    })

    return () => st.kill()
  }, [reduced])

  useEffect(() => {
    if (reduced) return
    const handleResize = () => ScrollTrigger.refresh()
    const debounced = () => setTimeout(handleResize, 100)
    window.addEventListener('resize', debounced)
    return () => window.removeEventListener('resize', debounced)
  }, [reduced])

  return (
    <section ref={sectionRef} className="overflow-hidden bg-warm-cream">
      <div className="flex h-[100dvh]">
        <div className="hidden md:flex w-[30%] flex-shrink-0 items-center px-12">
          <div>
            <span className="inline-block rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-mono font-medium text-warm-gold bg-warm-gold/10 mb-4">
              Gallery
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-espresso leading-[1.1]">
              The<br />Collection
            </h2>
          </div>
        </div>
        <div ref={galleryRef} className="flex gap-6 px-6 md:px-0 md:pr-12 items-center">
          {IMAGES.map((img) => (
            <div key={img.label} className="flex-shrink-0 w-[70vw] md:w-[40vw] max-w-[600px]">
              <div className="p-1.5 rounded-[2rem] bg-warm-stone/30 ring-1 ring-warm-border/40">
                <div className="bg-white rounded-[calc(2rem-0.375rem)] overflow-hidden">
                  <img src={img.src} alt={img.label} className="w-full h-[50vh] md:h-[60vh] object-cover" loading="lazy" />
                  <div className="p-4">
                    <p className="font-sans text-espresso/70 text-sm">{img.label}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
