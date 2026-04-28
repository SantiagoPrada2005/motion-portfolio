import { useRef, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { gsap, useGSAP, ScrollTrigger } from '../lib/gsap'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { getArticleBySlug, getAdjacentArticles } from '../data/journal'
import ImageWithFallback from '../components/ui/ImageWithFallback'

export default function JournalArticle() {
  const { slug } = useParams<{ slug: string }>()
  const article = slug ? getArticleBySlug(slug) : undefined
  const reduced = useReducedMotion()

  const heroRef = useRef<HTMLDivElement>(null)
  const heroImageRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  // Refresh ScrollTrigger after content renders (height changes)
  useEffect(() => {
    const timer = setTimeout(() => {
      ScrollTrigger.refresh()
    }, 300)
    return () => clearTimeout(timer)
  }, [slug])

  // ── GSAP animations ─────────────────────────────────────────────────
  useGSAP(
    () => {
      if (reduced) return

      // Hero image parallax
      if (heroImageRef.current && heroRef.current) {
        gsap.to(heroImageRef.current, {
          y: -100,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }

      // Paragraph fade-up reveal
      const paragraphs = gsap.utils.toArray<HTMLElement>(
        '.article-paragraph',
      )
      if (paragraphs.length > 0) {
        gsap.fromTo(
          paragraphs,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.05,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: contentRef.current,
              start: 'top 80%',
            },
          },
        )
      }
    },
    { dependencies: [reduced, slug], scope: heroRef },
  )

  // ── Not found ───────────────────────────────────────────────────────
  if (!article) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 py-24">
        <h1 className="font-serif text-4xl md:text-5xl text-espresso dark:text-warm-cream mb-4">
          Article not found
        </h1>
        <p className="text-espresso/60 dark:text-warm-cream/60 mb-8 font-sans text-center max-w-md">
          The article you are looking for does not exist or may have been removed.
        </p>
        <Link
          to="/journal"
          className="font-sans text-sm text-espresso/60 hover:text-espresso dark:hover:text-warm-cream transition-colors underline underline-offset-4"
        >
          &larr; Back to Journal
        </Link>
      </div>
    )
  }

  const { prev, next } = getAdjacentArticles(article.slug)
  const paragraphs = article.content.split('\n\n')

  return (
    <article
      ref={heroRef}
      className="overflow-x-hidden pb-24 md:pb-32"
    >
      {/* ── Back link ─────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto pt-6 px-6">
        <Link
          to="/journal"
          className="font-sans text-sm text-espresso/60 hover:text-espresso dark:hover:text-warm-cream transition-colors"
        >
          &larr; Journal
        </Link>
      </div>

      {/* ── Hero Image (full-bleed with parallax) ─────────────────────── */}
      <section className="w-full h-[50vh] md:h-[70vh] overflow-hidden mt-6">
        <div ref={heroImageRef} className="h-full will-change-transform">
          <ImageWithFallback
            src={article.image}
            alt={article.title}
            className="w-full h-[50vh] md:h-[70vh] object-cover"
          />
        </div>
      </section>

      {/* ── Article Header ─────────────────────────────────────────────── */}
      <section className="py-16 md:py-24 px-6">
        <div className="max-w-3xl mx-auto">
          {/* Date */}
          <p className="font-mono text-xs uppercase tracking-widest text-warm-gold mb-4">
            {article.date}
          </p>

          {/* Category pill */}
          <span className="inline-block rounded-full px-3 py-1 text-[10px] uppercase tracking-widest font-mono bg-warm-gold/10 text-warm-gold mb-6">
            {article.category}
          </span>

          {/* Title */}
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-espresso dark:text-warm-cream leading-tight mb-6">
            {article.title}
          </h1>

          {/* Author */}
          <p className="font-sans text-espresso/60 dark:text-warm-cream/60">
            By {article.author}
          </p>
        </div>
      </section>

      {/* ── Article Body ───────────────────────────────────────────────── */}
      <section className="px-6 pb-16 md:pb-24">
        <div ref={contentRef} className="max-w-3xl mx-auto">
          {paragraphs.map((paragraph, idx) => (
            <div key={idx}>
              <p className="article-paragraph font-serif text-lg md:text-xl leading-relaxed text-espresso/90 dark:text-warm-cream/90 mb-8">
                {paragraph}
              </p>

              {/* Pull quotes after paragraph 2 and paragraph 5 */}
              {(idx === 1 || idx === 4) && paragraphs[idx + 1] && (
                <blockquote className="border-l-4 border-warm-gold pl-6 my-12 font-serif italic text-2xl text-espresso dark:text-warm-cream leading-relaxed">
                  {paragraphs[idx + 1].split('.')[0]}.
                </blockquote>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── Article Navigation ─────────────────────────────────────────── */}
      <section className="px-6">
        <div className="max-w-3xl mx-auto">
          {/* Divider */}
          <hr className="border-t border-espresso/10 dark:border-warm-cream/10 mb-12" />

          {/* Previous / Next */}
          <div className="flex justify-between items-start gap-8 mb-12">
            {/* Previous */}
            <div className="flex-1 min-w-0">
              {prev ? (
                <>
                  <span className="block font-sans text-xs uppercase tracking-widest text-espresso/40 dark:text-warm-cream/40 mb-2">
                    &larr; Previous
                  </span>
                  <Link
                    to={`/journal/${prev.slug}`}
                    className="font-serif text-lg text-espresso dark:text-warm-cream hover:text-warm-gold dark:hover:text-warm-gold transition-colors leading-snug"
                  >
                    {prev.title}
                  </Link>
                </>
              ) : (
                <span />
              )}
            </div>

            {/* Next */}
            <div className="flex-1 min-w-0 text-right">
              {next ? (
                <>
                  <span className="block font-sans text-xs uppercase tracking-widest text-espresso/40 dark:text-warm-cream/40 mb-2">
                    Next &rarr;
                  </span>
                  <Link
                    to={`/journal/${next.slug}`}
                    className="font-serif text-lg text-espresso dark:text-warm-cream hover:text-warm-gold dark:hover:text-warm-gold transition-colors leading-snug"
                  >
                    {next.title}
                  </Link>
                </>
              ) : (
                <span />
              )}
            </div>
          </div>

          {/* Back to Journal */}
          <div className="text-center">
            <Link
              to="/journal"
              className="font-sans text-sm text-espresso/60 hover:text-espresso dark:hover:text-warm-cream transition-colors underline underline-offset-4"
            >
              Back to Journal
            </Link>
          </div>
        </div>
      </section>
    </article>
  )
}
