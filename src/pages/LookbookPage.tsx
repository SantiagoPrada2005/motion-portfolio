import { useState, useEffect, useRef, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { X, CaretLeft, CaretRight } from '@phosphor-icons/react'
import { gsap, useGSAP } from '../lib/gsap'
import { useReducedMotion } from '../hooks/useReducedMotion'

const LOOKBOOK_IMAGES = [
  {
    src: 'https://picsum.photos/seed/lookbook-1/1200/800',
    aspect: 'aspect-[3/2]',
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    src: 'https://picsum.photos/seed/lookbook-2/800/1000',
    aspect: 'aspect-[4/5]',
    span: 'md:col-span-1 md:row-span-2',
  },
  {
    src: 'https://picsum.photos/seed/lookbook-3/800/600',
    aspect: 'aspect-[4/3]',
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    src: 'https://picsum.photos/seed/lookbook-4/600/800',
    aspect: 'aspect-[3/4]',
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    src: 'https://picsum.photos/seed/lookbook-5/1000/800',
    aspect: 'aspect-[5/4]',
    span: 'md:col-span-2 md:row-span-1',
  },
  {
    src: 'https://picsum.photos/seed/lookbook-6/800/800',
    aspect: 'aspect-square',
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    src: 'https://picsum.photos/seed/lookbook-7/1200/800',
    aspect: 'aspect-[3/2]',
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    src: 'https://picsum.photos/seed/lookbook-8/800/600',
    aspect: 'aspect-[4/3]',
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    src: 'https://picsum.photos/seed/lookbook-9/600/800',
    aspect: 'aspect-[3/4]',
    span: 'md:col-span-1 md:row-span-2',
  },
  {
    src: 'https://picsum.photos/seed/lookbook-10/800/600',
    aspect: 'aspect-[4/3]',
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    src: 'https://picsum.photos/seed/lookbook-11/1000/800',
    aspect: 'aspect-[5/4]',
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    src: 'https://picsum.photos/seed/lookbook-12/1200/800',
    aspect: 'aspect-[3/2]',
    span: 'md:col-span-2 md:row-span-1',
  },
  {
    src: 'https://picsum.photos/seed/lookbook-13/800/1000',
    aspect: 'aspect-[4/5]',
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    src: 'https://picsum.photos/seed/lookbook-14/800/600',
    aspect: 'aspect-[4/3]',
    span: 'md:col-span-1 md:row-span-1',
  },
]

export default function LookbookPage() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const reduced = useReducedMotion()

  const gridRef = useRef<HTMLDivElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const imageContainerRef = useRef<HTMLDivElement>(null)

  // ── GSAP: staggered grid entrance ──────────────────────────────────
  useGSAP(
    () => {
      if (reduced) return

      const items = gridRef.current?.querySelectorAll('.lookbook-item')
      if (items && items.length > 0) {
        gsap.fromTo(
          items,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.05,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 85%',
            },
          },
        )
      }
    },
    { dependencies: [reduced], scope: gridRef },
  )

  // ── GSAP: fullscreen overlay entrance ──────────────────────────────
  useGSAP(
    () => {
      if (reduced) return
      if (selectedIndex === null) return

      if (overlayRef.current) {
        gsap.fromTo(
          overlayRef.current,
          { scale: 0.9, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.3, ease: 'power3.out' },
        )
      }
    },
    { dependencies: [selectedIndex, reduced], scope: overlayRef },
  )

  // ── Keyboard navigation ────────────────────────────────────────────
  useEffect(() => {
    if (selectedIndex === null) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null)
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev !== null ? (prev - 1 + LOOKBOOK_IMAGES.length) % LOOKBOOK_IMAGES.length : prev,
        )
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev !== null ? (prev + 1) % LOOKBOOK_IMAGES.length : prev,
        )
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedIndex])

  // ── Lock body scroll when viewer is open ───────────────────────────
  useEffect(() => {
    if (selectedIndex !== null) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [selectedIndex])

  // ── Navigation helpers ─────────────────────────────────────────────
  const goNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev !== null ? (prev + 1) % LOOKBOOK_IMAGES.length : prev,
    )
  }, [])

  const goPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev !== null
        ? (prev - 1 + LOOKBOOK_IMAGES.length) % LOOKBOOK_IMAGES.length
        : prev,
    )
  }, [])

  const closeViewer = useCallback(() => {
    setSelectedIndex(null)
  }, [])

  return (
    <div className="min-h-screen bg-warm-cream dark:bg-oled-black">
      {/* ── Page Header ─────────────────────────────────────────────── */}
      <div className="px-6 pt-8">
        <Link
          to="/"
          className="font-sans text-sm text-espresso/60 hover:text-espresso dark:text-warm-cream/60 dark:hover:text-warm-cream transition-colors"
        >
          &larr; Home
        </Link>
      </div>

      <header className="px-6 pt-16 pb-12 md:pt-24 md:pb-16 text-center">
        <h1 className="font-serif text-5xl md:text-6xl text-espresso dark:text-warm-cream mb-4">
          Lookbook
        </h1>
        <p className="font-sans text-espresso/60 dark:text-warm-cream/60 text-lg max-w-md mx-auto">
          A visual journey through our collections
        </p>
      </header>

      {/* ── Moodboard Grid ──────────────────────────────────────────── */}
      <section ref={gridRef} className="px-2 md:px-6 pb-24 md:pb-32">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-2 md:gap-4 auto-rows-[200px] md:auto-rows-[250px] grid-flow-dense">
          {LOOKBOOK_IMAGES.map((img, idx) => (
            <div
              key={idx}
              className={`lookbook-item ${img.span} ${img.aspect} overflow-hidden cursor-pointer`}
              onClick={() => setSelectedIndex(idx)}
            >
              <img
                src={img.src}
                alt={`Lookbook image ${idx + 1}`}
                className="w-full h-full object-cover brightness-90 contrast-110 saturate-75 hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </section>

      {/* ── Fullscreen Viewer ────────────────────────────────────────── */}
      {selectedIndex !== null && (
        <div
          ref={overlayRef}
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-3xl flex items-center justify-center"
          onClick={closeViewer}
        >
          {/* Close button */}
          <button
            className="absolute top-6 right-6 text-white hover:text-white/70 transition-colors z-10"
            onClick={closeViewer}
            aria-label="Close viewer"
          >
            <X size={32} weight="light" />
          </button>

          {/* Left arrow */}
          <button
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white hover:text-white/70 transition-colors z-10"
            onClick={(e) => {
              e.stopPropagation()
              goPrev()
            }}
            aria-label="Previous image"
          >
            <CaretLeft size={40} weight="light" />
          </button>

          {/* Right arrow */}
          <button
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white hover:text-white/70 transition-colors z-10"
            onClick={(e) => {
              e.stopPropagation()
              goNext()
            }}
            aria-label="Next image"
          >
            <CaretRight size={40} weight="light" />
          </button>

          {/* Image counter */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/50 font-mono text-xs tracking-wider">
            {selectedIndex + 1} / {LOOKBOOK_IMAGES.length}
          </div>

          {/* Image */}
          <div
            ref={imageContainerRef}
            className="pointer-events-none"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              key={selectedIndex}
              src={LOOKBOOK_IMAGES[selectedIndex].src}
              alt={`Lookbook image ${selectedIndex + 1}`}
              className="max-w-[90vw] max-h-[90vh] object-contain"
            />
          </div>
        </div>
      )}
    </div>
  )
}
