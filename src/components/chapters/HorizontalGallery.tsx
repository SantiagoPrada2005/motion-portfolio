import { useRef, useEffect, useState } from 'react'
import { gsap } from '../../lib/gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import DoubleBezel from '../ui/DoubleBezel'

const IMAGES = [
  { src: 'https://picsum.photos/seed/gallery-1/800/600', label: 'Dining Chair No. 4' },
  { src: 'https://picsum.photos/seed/gallery-2/800/600', label: 'Lounge Ottoman' },
  { src: 'https://picsum.photos/seed/gallery-3/800/600', label: 'Side Table Brass' },
  { src: 'https://picsum.photos/seed/gallery-4/800/600', label: 'Floor Lamp Arc' },
  { src: 'https://picsum.photos/seed/gallery-5/800/600', label: 'Coffee Table Nero' },
]

function useIsMobile() {
  const [mobile, setMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false
  )
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const handler = (e: MediaQueryListEvent) => setMobile(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])
  return mobile
}

function DesktopGallery({ galleryRef }: { galleryRef: React.RefObject<HTMLDivElement | null> }) {
  return (
    <section className="hidden md:flex overflow-hidden bg-warm-cream dark:bg-oled-black">
      <div className="flex h-[100dvh]">
        <div className="w-[30%] flex-shrink-0 flex items-center px-12">
          <div>
            <span className="inline-block rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-mono font-medium text-warm-gold bg-warm-gold/10 mb-4">
              Gallery
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-espresso dark:text-warm-cream leading-[1.1]">
              The<br />Collection
            </h2>
          </div>
        </div>
        <div ref={galleryRef} className="flex gap-6 px-6 md:px-0 md:pr-12 items-center">
          {IMAGES.map((img) => (
            <div key={img.label} className="flex-shrink-0 w-[70vw] md:w-[40vw] max-w-[600px]">
              <div className="p-1.5 rounded-[2rem] bg-warm-stone/30 dark:bg-espresso/20 ring-1 ring-warm-border/40 dark:ring-warm-cream/10">
                <div className="bg-white dark:bg-espresso rounded-[calc(2rem-0.375rem)] overflow-hidden">
                  <img src={img.src} alt={img.label} className="w-full h-[50vh] md:h-[60vh] object-cover aspect-[4/3] brightness-90 contrast-110 saturate-75" loading="lazy" />
                  <div className="p-4">
                    <p className="font-sans text-espresso/70 dark:text-warm-cream/70 text-sm">{img.label}</p>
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

function MobileGallery() {
  return (
    <section className="md:hidden py-24 px-6 bg-warm-cream dark:bg-oled-black">
      <div className="mb-12">
        <span className="inline-block rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-mono font-medium text-warm-gold bg-warm-gold/10 mb-4">
          Gallery
        </span>
        <h2 className="font-serif text-3xl font-bold text-espresso dark:text-warm-cream leading-[1.1]">
          The Collection
        </h2>
      </div>
      <div className="flex flex-col gap-8">
        {IMAGES.map((img) => (
          <div key={img.label}>
            <DoubleBezel>
              <img src={img.src} alt={img.label} className="w-full h-[30vh] object-cover rounded-[calc(2rem-0.75rem)] aspect-[4/3] brightness-90 contrast-110 saturate-75" loading="lazy" />
              <div className="pt-4">
                <p className="font-sans text-espresso/70 dark:text-warm-cream/70 text-sm">{img.label}</p>
              </div>
            </DoubleBezel>
          </div>
        ))}
      </div>
    </section>
  )
}

export default function HorizontalGallery() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const galleryRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const isMobile = useIsMobile()

  useEffect(() => {
    if (reduced || isMobile) return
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
  }, [reduced, isMobile])

  return (
    <>
      <div ref={sectionRef}>
        <DesktopGallery galleryRef={galleryRef} />
        <MobileGallery />
      </div>
    </>
  )
}
