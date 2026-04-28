import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gsap, useGSAP } from '../lib/gsap'
import { useReducedMotion } from '../hooks/useReducedMotion'
import JOURNAL, { type JournalEntry } from '../data/journal'
import DoubleBezel from '../components/ui/DoubleBezel'
import ImageWithFallback from '../components/ui/ImageWithFallback'

// ── ArticleCard (defined in same file per spec) ──────────────────────

function ArticleCard({ article }: { article: JournalEntry }) {
  return (
    <Link
      to={`/journal/${article.slug}`}
      className="group block h-full"
      aria-label={`Read "${article.title}"`}
    >
      <DoubleBezel className="h-full">
        <div className="flex flex-col h-full">
          {/* Image */}
          <div className="overflow-hidden rounded-2xl">
            <ImageWithFallback
              src={article.image}
              alt={article.title}
              className="w-full aspect-[4/3] object-cover rounded-2xl brightness-90 contrast-110 saturate-75 transition-transform duration-700 group-hover:scale-105"
            />
          </div>

          {/* Content */}
          <div className="flex-1 flex flex-col justify-between mt-6">
            <div>
              {/* Date + Category row */}
              <div className="flex items-center gap-3 mb-3">
                <span className="font-mono text-[10px] uppercase tracking-widest text-warm-gold">
                  {article.date}
                </span>
                <span className="rounded-full px-3 py-1 text-[10px] uppercase tracking-widest font-mono bg-warm-gold/10 text-warm-gold">
                  {article.category}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-serif text-xl font-semibold text-espresso dark:text-warm-cream group-hover:text-warm-gold transition-colors duration-300">
                {article.title}
              </h3>

              {/* Excerpt */}
              <p className="font-sans text-sm text-espresso/60 dark:text-warm-cream/60 mt-2 line-clamp-3 leading-relaxed">
                {article.excerpt}
              </p>
            </div>
          </div>
        </div>
      </DoubleBezel>
    </Link>
  )
}

// ── JournalIndex ─────────────────────────────────────────────────────

export default function JournalIndex() {
  const reduced = useReducedMotion()
  const [visibleCount, setVisibleCount] = useState(4)

  const heroRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  const totalArticles = JOURNAL.length

  // ── Hero fade-in + grid cards stagger (ScrollTrigger) ─────────────
  useGSAP(
    () => {
      if (reduced) return

      // Hero section: simple fade-in on mount
      if (heroRef.current) {
        gsap.fromTo(heroRef.current, { opacity: 0 }, { opacity: 1, duration: 1, ease: 'power3.out' })
      }

      // Grid cards: staggered fade-up, triggered when grid enters viewport
      if (gridRef.current) {
        const cards = gridRef.current.querySelectorAll('.article-card')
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
                trigger: gridRef.current,
                start: 'top 80%',
              },
            },
          )
        }
      }
    },
    { dependencies: [reduced] },
  )

  // ── Animate new cards added via Load More ─────────────────────────
  useGSAP(
    () => {
      if (reduced || visibleCount <= 4) return

      if (gridRef.current) {
        const cards = gridRef.current.querySelectorAll('.article-card')
        const newCards = Array.from(cards).slice(visibleCount - 2)
        if (newCards.length > 0) {
          gsap.fromTo(
            newCards,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.1,
              ease: 'power3.out',
            },
          )
        }
      }
    },
    { dependencies: [visibleCount, reduced] },
  )

  const visibleArticles = JOURNAL.slice(0, visibleCount)

  // ── Render ──────────────────────────────────────────────────────────

  return (
    <div className="pt-0 pb-24 md:pb-32">
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="relative w-full h-[50vh] md:h-[60vh] overflow-hidden"
      >
        <ImageWithFallback
          src="https://picsum.photos/seed/journal-hero/1920/600"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso/60 to-transparent" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white text-center leading-tight">
            Stories from the Atelier
          </h1>
          <p className="font-sans text-white/80 text-base md:text-lg text-center mt-4 max-w-2xl">
            Thoughts on craft, material, and the making of heirloom
            furniture
          </p>
        </div>
      </section>

      {/* ── Grid Section ─────────────────────────────────────────────── */}
      <section className="px-6 max-w-7xl mx-auto mt-16 md:mt-24">
        {/* Section label pill */}
        <div className="flex justify-center mb-3">
          <span className="rounded-full px-3 py-1 text-[10px] uppercase tracking-widest font-mono bg-warm-gold/10 text-warm-gold">
            Journal
          </span>
        </div>

        {/* Section heading */}
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-espresso dark:text-warm-cream text-center mb-12 md:mb-16">
          Latest Stories
        </h2>

        {/* Article grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {visibleArticles.map((article) => (
            <div key={article.slug} className="article-card">
              <ArticleCard article={article} />
            </div>
          ))}
        </div>

        {/* Load More — shown only when more articles exist */}
        {visibleCount < totalArticles && (
          <div className="flex justify-center mt-12">
            <button
              onClick={() =>
                setVisibleCount((prev) =>
                  Math.min(prev + 2, totalArticles),
                )
              }
              className="group inline-flex items-center gap-3 rounded-full px-6 py-3 font-sans font-medium text-sm bg-transparent text-espresso ring-1 ring-espresso/20 hover:ring-espresso/40 dark:text-warm-cream dark:ring-warm-cream/20 dark:hover:ring-warm-cream/40 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-warm-gold"
            >
              Load More
            </button>
          </div>
        )}
      </section>
    </div>
  )
}
