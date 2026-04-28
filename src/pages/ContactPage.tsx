import { useRef, useState, type FormEvent } from 'react'
import { ArrowRight, MapPin, Clock, Phone } from '@phosphor-icons/react'
import { gsap, useGSAP } from '../lib/gsap'
import { useReducedMotion } from '../hooks/useReducedMotion'
import ImageWithFallback from '../components/ui/ImageWithFallback'
import ButtonInButton from '../components/ui/ButtonInButton'
import DoubleBezel from '../components/ui/DoubleBezel'

const SHOWROOMS = [
  {
    city: 'New York',
    address: '47 Madison Avenue\nNew York, NY 10022',
    hours: 'Mon–Sat, 10am – 6pm',
    phone: '+1 (212) 555-0189',
    image: 'https://picsum.photos/seed/showroom-ny/800/600',
    mapUrl: 'https://maps.google.com/?q=47+Madison+Avenue+New+York',
  },
  {
    city: 'Milano',
    address: 'Via della Spiga, 28\n20121 Milano',
    hours: 'Mon–Sat, 10am – 7pm',
    phone: '+39 02 555 1234',
    image: 'https://picsum.photos/seed/showroom-milano/800/600',
    mapUrl: 'https://maps.google.com/?q=Via+della+Spiga+28+Milano',
  },
  {
    city: 'Tokyo',
    address: '2-1-12 Minami-Aoyama\nMinato, Tokyo 107-0062',
    hours: 'Tue–Sun, 11am – 7pm',
    phone: '+81 3-5555-6789',
    image: 'https://picsum.photos/seed/showroom-tokyo/800/600',
    mapUrl: 'https://maps.google.com/?q=Minami-Aoyama+Tokyo',
  },
]

const SUBJECT_OPTIONS = [
  'Select a subject',
  'General Inquiry',
  'Product Question',
  'Private Viewing',
  'Press & Media',
]

interface FormState {
  name: string
  email: string
  subject: string
  message: string
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function ContactPage() {
  const reduced = useReducedMotion()

  // ── Form state ─────────────────────────────────────────────────────
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  // ── Refs ───────────────────────────────────────────────────────────
  const heroRef = useRef<HTMLDivElement>(null)
  const heroTitleRef = useRef<HTMLHeadingElement>(null)
  const heroTextRef = useRef<HTMLParagraphElement>(null)
  const heroBtnRef = useRef<HTMLDivElement>(null)

  const showroomSectionRef = useRef<HTMLElement>(null)
  const showroomGridRef = useRef<HTMLDivElement>(null)

  const formSectionRef = useRef<HTMLElement>(null)

  // ── Hero entrance ──────────────────────────────────────────────────
  useGSAP(
    () => {
      if (reduced) return

      if (heroTitleRef.current) {
        gsap.fromTo(
          heroTitleRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        )
      }
      if (heroTextRef.current) {
        gsap.fromTo(
          heroTextRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, delay: 0.15, ease: 'power3.out' },
        )
      }
      if (heroBtnRef.current) {
        gsap.fromTo(
          heroBtnRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, delay: 0.3, ease: 'power3.out' },
        )
      }
    },
    { dependencies: [reduced], scope: heroRef },
  )

  // ── Showroom cards stagger ─────────────────────────────────────────
  useGSAP(
    () => {
      if (reduced) return

      const cards = showroomGridRef.current?.querySelectorAll('.showroom-card')
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: showroomGridRef.current,
              start: 'top 85%',
            },
          },
        )
      }
    },
    { dependencies: [reduced], scope: showroomSectionRef },
  )

  // ── Form fade-up ───────────────────────────────────────────────────
  useGSAP(
    () => {
      if (reduced) return

      const formEl = formSectionRef.current?.querySelector('.form-container')
      if (formEl) {
        gsap.fromTo(
          formEl,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: formEl,
              start: 'top 88%',
            },
          },
        )
      }
    },
    { dependencies: [reduced], scope: formSectionRef },
  )

  // ── Form handler ──────────────────────────────────────────────────
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()

    const nextErrors: Record<string, string> = {}

    if (!form.name.trim()) {
      nextErrors.name = 'Name is required.'
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Email is required.'
    } else if (!EMAIL_RE.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!form.subject || form.subject === SUBJECT_OPTIONS[0]) {
      nextErrors.subject = 'Please select a subject.'
    }
    if (!form.message.trim()) {
      nextErrors.message = 'Message is required.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    setSubmitting(true)
    setErrors({})

    // Simulate async submission
    setTimeout(() => {
      setSubmitting(false)
      setSubmitted(true)
    }, 1500)
  }

  return (
    <div id="main-content" className="min-h-screen bg-warm-cream dark:bg-oled-black">
      {/* ═════════════════════════════════════════════════════════════════
          HERO CTA
          ═════════════════════════════════════════════════════════════════ */}
      <section
        ref={heroRef}
        className="relative h-[50vh] md:h-[60vh] overflow-hidden flex items-center justify-center mb-24 md:mb-32"
      >
        <img
          src="https://picsum.photos/seed/contact-hero/1920/800"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso/50 via-espresso/30 to-espresso/70" />
        <div className="relative z-10 text-center max-w-3xl px-6">
          <h1
            ref={heroTitleRef}
            className="font-serif text-5xl md:text-7xl text-white font-bold mb-4"
          >
            Begin Your Collection
          </h1>
          <p
            ref={heroTextRef}
            className="font-sans text-lg md:text-xl text-white/70 mb-8"
          >
            Schedule a private viewing at one of our showrooms
          </p>
          <div ref={heroBtnRef}>
            <ButtonInButton href="#inquiry" variant="primary">
              Schedule a Private Viewing
            </ButtonInButton>
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════
          SHOWROOM CARDS
          ═════════════════════════════════════════════════════════════════ */}
      <section ref={showroomSectionRef} className="mb-24 md:mb-32">
        <div className="max-w-7xl mx-auto px-6">
          {/* Section header */}
          <div className="mb-16 md:mb-20">
            <span className="inline-block font-sans text-xs uppercase tracking-widest text-warm-gold bg-warm-gold/10 px-4 py-1.5 rounded-full mb-6">
              Visit Us
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-espresso dark:text-warm-cream">
              Our Showrooms
            </h2>
          </div>

          {/* Cards */}
          <div
            ref={showroomGridRef}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {SHOWROOMS.map((showroom) => (
              <div key={showroom.city} className="showroom-card">
                <DoubleBezel className="h-full">
                  <div className="flex flex-col gap-5">
                    {/* Image */}
                    <div className="overflow-hidden rounded-2xl">
                      <div className="aspect-[4/3] group">
                        <ImageWithFallback
                          src={showroom.image}
                          alt={`${showroom.city} showroom`}
                          className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                        />
                      </div>
                    </div>

                    {/* City */}
                    <h3 className="font-serif text-2xl text-espresso dark:text-warm-cream">
                      {showroom.city}
                    </h3>

                    {/* Address */}
                    <p className="font-sans text-sm text-espresso/60 dark:text-warm-cream/60 leading-relaxed whitespace-pre-line">
                      <MapPin className="inline-block w-4 h-4 mr-1.5 -mt-0.5" />
                      {showroom.address}
                    </p>

                    {/* Hours */}
                    <p className="font-sans text-sm text-espresso/60 dark:text-warm-cream/60 flex items-start gap-1.5">
                      <Clock className="w-4 h-4 flex-shrink-0 mt-0.5" />
                      {showroom.hours}
                    </p>

                    {/* Phone */}
                    <p className="font-sans text-sm text-espresso/60 dark:text-warm-cream/60 flex items-start gap-1.5">
                      <Phone className="w-4 h-4 flex-shrink-0 mt-0.5" />
                      {showroom.phone}
                    </p>

                    {/* Directions */}
                    <a
                      href={showroom.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-sans text-sm text-warm-gold hover:text-warm-gold/80 transition-colors duration-300 mt-1"
                    >
                      Get Directions
                      <ArrowRight className="w-3.5 h-3.5" weight="bold" />
                    </a>
                  </div>
                </DoubleBezel>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════
          INQUIRY FORM
          ═════════════════════════════════════════════════════════════════ */}
      <section ref={formSectionRef} id="inquiry" className="pb-24 md:pb-32">
        <div className="max-w-2xl mx-auto px-6">
          {/* Section header */}
          <div className="mb-12 md:mb-16">
            <span className="inline-block font-sans text-xs uppercase tracking-widest text-warm-gold bg-warm-gold/10 px-4 py-1.5 rounded-full mb-6">
              Get in Touch
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-espresso dark:text-warm-cream mb-4">
              Send an Inquiry
            </h2>
            <p className="font-sans text-espresso/60 dark:text-warm-cream/60 text-lg">
              Our team will respond within 24 hours.
            </p>
          </div>

          {/* Form */}
          <div className="form-container">
            <DoubleBezel>
              {submitted ? (
                /* ── Success state ──────────────────────────────────── */
                <div className="py-12 text-center">
                  <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-warm-gold/10 flex items-center justify-center">
                    <svg
                      className="w-8 h-8 text-warm-gold"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <h3 className="font-serif text-2xl text-espresso dark:text-warm-cream mb-2">
                    Thank you.
                  </h3>
                  <p className="font-sans text-espresso/60 dark:text-warm-cream/60">
                    We{"'"}ll be in touch soon.
                  </p>
                </div>
              ) : (
                /* ── Form fields ────────────────────────────────────── */
                <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="font-sans text-xs uppercase tracking-widest text-espresso/60 dark:text-warm-cream/50 mb-2 block"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-transparent border border-warm-border/40 dark:border-warm-cream/10 rounded-xl font-sans text-espresso dark:text-warm-cream focus:outline-none focus:border-warm-gold transition-colors duration-300"
                      placeholder="Your full name"
                    />
                    {errors.name && (
                      <p className="text-red-500/80 text-sm mt-1 font-sans">{errors.name}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="font-sans text-xs uppercase tracking-widest text-espresso/60 dark:text-warm-cream/50 mb-2 block"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-transparent border border-warm-border/40 dark:border-warm-cream/10 rounded-xl font-sans text-espresso dark:text-warm-cream focus:outline-none focus:border-warm-gold transition-colors duration-300"
                      placeholder="you@example.com"
                    />
                    {errors.email && (
                      <p className="text-red-500/80 text-sm mt-1 font-sans">{errors.email}</p>
                    )}
                  </div>

                  {/* Subject */}
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="font-sans text-xs uppercase tracking-widest text-espresso/60 dark:text-warm-cream/50 mb-2 block"
                    >
                      Subject
                    </label>
                    <select
                      id="contact-subject"
                      name="subject"
                      required
                      value={form.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-transparent border border-warm-border/40 dark:border-warm-cream/10 rounded-xl font-sans text-espresso dark:text-warm-cream focus:outline-none focus:border-warm-gold transition-colors duration-300 appearance-none"
                    >
                      {SUBJECT_OPTIONS.map((opt) => (
                        <option key={opt} value={opt === SUBJECT_OPTIONS[0] ? '' : opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.subject && (
                      <p className="text-red-500/80 text-sm mt-1 font-sans">{errors.subject}</p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="font-sans text-xs uppercase tracking-widest text-espresso/60 dark:text-warm-cream/50 mb-2 block"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-transparent border border-warm-border/40 dark:border-warm-cream/10 rounded-xl font-sans text-espresso dark:text-warm-cream focus:outline-none focus:border-warm-gold transition-colors duration-300 resize-y"
                      placeholder="Tell us about your project or inquiry..."
                    />
                    {errors.message && (
                      <p className="text-red-500/80 text-sm mt-1 font-sans">{errors.message}</p>
                    )}
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="mt-2 group inline-flex items-center justify-center gap-3 rounded-full px-6 py-3 font-sans font-medium text-sm transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-warm-gold bg-espresso text-white hover:bg-espresso/90 dark:bg-warm-cream dark:text-espresso dark:hover:bg-warm-cream/90 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {submitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white dark:border-espresso/30 dark:border-t-espresso rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <span>Send Inquiry</span>
                        <span className="w-8 h-8 rounded-full bg-black/5 dark:bg-white/10 flex items-center justify-center transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-1 group-hover:-translate-y-[1px] group-hover:scale-105">
                          <ArrowRight className="w-4 h-4" weight="light" />
                        </span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </DoubleBezel>
          </div>
        </div>
      </section>
    </div>
  )
}
