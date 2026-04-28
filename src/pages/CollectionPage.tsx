import { useRef, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { gsap, useGSAP } from '../lib/gsap'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { getProductBySlug, getRelatedProducts } from '../data/catalogue'
import DoubleBezel from '../components/ui/DoubleBezel'
import ButtonInButton from '../components/ui/ButtonInButton'
import ImageWithFallback from '../components/ui/ImageWithFallback'

export default function CollectionPage() {
  const { slug } = useParams<{ slug: string }>()
  const product = slug ? getProductBySlug(slug) : undefined
  const reduced = useReducedMotion()

  const heroRef = useRef<HTMLDivElement>(null)
  const heroImageRef = useRef<HTMLDivElement>(null)
  const heroInfoRef = useRef<HTMLDivElement>(null)
  const materialsRef = useRef<HTMLDivElement>(null)
  const specsRef = useRef<HTMLDivElement>(null)
  const relatedRef = useRef<HTMLDivElement>(null)

  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : false,
  )

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 768)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // ── GSAP animations ────────────────────────────────────────────────
  useGSAP(
    () => {
      if (reduced) return

      // Hero image entrance (mount only, no scroll trigger)
      if (heroImageRef.current) {
        gsap.fromTo(
          heroImageRef.current,
          { scale: 1.1, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.2, ease: 'power3.out' },
        )
      }

      // Hero info entrance
      if (heroInfoRef.current) {
        gsap.fromTo(
          heroInfoRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, delay: 0.3, ease: 'power3.out' },
        )
      }

      // Hero image parallax — desktop only, scrubbed scroll
      if (isDesktop && heroImageRef.current) {
        gsap.to(heroImageRef.current, {
          y: -80,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }

      // Materials — staggered fade-up
      if (materialsRef.current) {
        const cards = materialsRef.current.querySelectorAll('.material-card')
        if (cards.length > 0) {
          gsap.fromTo(
            cards,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: materialsRef.current,
                start: 'top 80%',
              },
            },
          )
        }
      }

      // Specifications — counter animation on numeric-looking values
      if (specsRef.current) {
        const valueEls = specsRef.current.querySelectorAll('.spec-value')
        valueEls.forEach((el) => {
          const fullText = el.textContent || ''
          const match = fullText.match(/^([\d.]+)\s*(.*)$/)
          if (match) {
            const target = parseFloat(match[1])
            const unit = match[2] || ''
            const hasDecimal = match[1].includes('.')
            const obj = { val: 0 }
            el.textContent = `0 ${unit}`
            gsap.to(obj, {
              val: target,
              duration: 1.8,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 90%',
              },
              onUpdate: () => {
                el.textContent = hasDecimal
                  ? `${obj.val.toFixed(1)} ${unit}`
                  : `${Math.round(obj.val)} ${unit}`
              },
            })
          }
        })
      }

      // Related pieces — staggered fade-up
      if (relatedRef.current) {
        const cards = relatedRef.current.querySelectorAll('.related-card')
        if (cards.length > 0) {
          gsap.fromTo(
            cards,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: relatedRef.current,
                start: 'top 80%',
              },
            },
          )
        }
      }
    },
    { dependencies: [reduced, isDesktop, product?.slug], scope: heroRef },
  )

  // ── Product not found ──────────────────────────────────────────────
  if (!product) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 py-24">
        <h1 className="font-serif text-4xl md:text-5xl text-espresso dark:text-warm-cream mb-4">
          Product not found
        </h1>
        <p className="text-espresso/60 dark:text-warm-cream/60 mb-8 font-sans text-center max-w-md">
          The piece you are looking for does not exist or may have been removed
          from the collection.
        </p>
        <Link
          to="/"
          className="font-sans text-sm text-espresso/60 hover:text-espresso dark:hover:text-warm-cream transition-colors underline underline-offset-4"
        >
          Return to the collection
        </Link>
      </div>
    )
  }

  const relatedProducts = getRelatedProducts(product.category, product.slug)

  return (
    <div className="py-24 md:py-32 px-6" ref={heroRef}>
      {/* ── Back link ──────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto mb-12">
        <Link
          to="/"
          className="font-sans text-sm text-espresso/60 hover:text-espresso dark:hover:text-warm-cream transition-colors"
        >
          &larr; Back to Collections
        </Link>
      </div>

      {/* ── Product Hero ───────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto mb-24 md:mb-32">
        <div className="flex flex-col md:flex-row gap-8 md:gap-16">
          {/* Left — Main image with parallax */}
          <div className="flex-[2] overflow-hidden rounded-[2rem]">
            <div ref={heroImageRef} className="will-change-transform">
              <ImageWithFallback
                src={product.images[0]}
                alt={product.title}
                className="w-full object-cover aspect-[4/3] md:aspect-[3/4] lg:aspect-[4/3] md:h-[75vh] rounded-[2rem]"
              />
            </div>
          </div>

          {/* Right — Product info */}
          <div
            ref={heroInfoRef}
            className="flex-1 flex flex-col justify-center gap-6"
          >
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-espresso dark:text-warm-cream leading-tight">
              {product.title}
            </h1>
            <p className="text-espresso/60 dark:text-warm-cream/60 font-sans text-lg leading-relaxed">
              {product.subtitle}
            </p>
            <p className="text-espresso/80 dark:text-warm-cream/80 font-sans leading-relaxed">
              {product.description}
            </p>
            <div className="pt-4">
              <ButtonInButton href="#inquire" variant="primary">
                Inquire
              </ButtonInButton>
            </div>
          </div>
        </div>
      </section>

      {/* ── Materials Showcase ──────────────────────────────────────── */}
      {product.materials.length > 0 && (
        <section ref={materialsRef} className="mb-24 md:mb-32">
          <div className="max-w-7xl mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-espresso dark:text-warm-cream mb-12">
              Materials
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {product.materials.map((material, idx) => (
                <div key={idx} className="material-card">
                  <DoubleBezel>
                    <div>
                      <ImageWithFallback
                        src={material.image}
                        alt={material.name}
                        className="w-full aspect-[4/3] object-cover rounded-2xl brightness-90 contrast-110 saturate-75"
                      />
                      <h3 className="font-serif text-xl font-semibold text-espresso dark:text-warm-cream mt-5 mb-2">
                        {material.name}
                      </h3>
                      <p className="font-sans text-sm text-espresso/60 dark:text-warm-cream/60 leading-relaxed">
                        {material.description}
                      </p>
                    </div>
                  </DoubleBezel>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Specifications ──────────────────────────────────────────── */}
      {product.dimensions.length > 0 && (
        <section ref={specsRef} className="mb-24 md:mb-32">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-espresso dark:text-warm-cream mb-12">
              Specifications
            </h2>
            <div className="divide-y divide-warm-border/30 dark:divide-warm-cream/10">
              {product.dimensions.map((dim, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center py-5"
                >
                  <span className="font-mono text-xs uppercase tracking-wider text-warm-gold">
                    {dim.label}
                  </span>
                  <span className="spec-value font-sans text-espresso dark:text-warm-cream text-lg">
                    {dim.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Related Pieces ──────────────────────────────────────────── */}
      {relatedProducts.length > 0 && (
        <section ref={relatedRef}>
          <div className="max-w-7xl mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-espresso dark:text-warm-cream mb-12">
              Related Pieces
            </h2>

            <div
              className="flex gap-6 overflow-x-auto pb-4 px-1 snap-x snap-mandatory"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' } as React.CSSProperties}
            >
              {relatedProducts.map((rp) => (
                <Link
                  key={rp.slug}
                  to={`/collection/${rp.slug}`}
                  className="related-card flex-shrink-0 w-[280px] md:w-[340px] snap-start group"
                >
                  <DoubleBezel className="h-full">
                    <div className="h-full flex flex-col">
                      <div className="overflow-hidden rounded-2xl">
                        <ImageWithFallback
                          src={rp.images[0]}
                          alt={rp.title}
                          className="w-full aspect-[4/3] object-cover rounded-2xl transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                        />
                      </div>
                      <div className="mt-5 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="font-serif text-lg font-semibold text-espresso dark:text-warm-cream">
                            {rp.title}
                          </h3>
                          <p className="font-sans text-sm text-espresso/60 dark:text-warm-cream/60 mt-1 line-clamp-2">
                            {rp.subtitle}
                          </p>
                        </div>
                      </div>
                    </div>
                  </DoubleBezel>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
