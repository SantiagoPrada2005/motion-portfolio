import { useRef, useState } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const LINKS = [
  { label: 'Collections', href: '#collections' },
  { label: 'Craftsmanship', href: '#craftsmanship' },
  { label: 'Heritage', href: '#heritage' },
  { label: 'Contact', href: '#contact' },
]

export default function FloatingNav() {
  const [open, setOpen] = useState(false)
  const overlayRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      if (reduced || !open) return
      gsap.fromTo(
        '.nav-link',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.6,
          ease: 'power3.out',
        }
      )
    },
    { scope: overlayRef, dependencies: [open, reduced], revertOnUpdate: true }
  )

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-40 flex justify-center mt-6 px-4">
        <div className="backdrop-blur-2xl bg-white/70 rounded-full px-6 py-3 ring-1 ring-warm-border/30 shadow-[0_8px_32px_rgba(28,25,23,0.04)] flex items-center gap-8">
          <span className="font-serif text-espresso font-semibold text-sm tracking-wide">
            ATELIER
          </span>
          <div className="hidden md:flex items-center gap-6">
            {LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-sans text-espresso/60 hover:text-espresso text-xs font-medium tracking-wider uppercase transition-colors duration-500"
              >
                {link.label}
              </a>
            ))}
          </div>
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden relative min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            <span
              className={`absolute w-4 h-[1.5px] bg-espresso transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                open ? 'rotate-45' : '-translate-y-1'
              }`}
            />
            <span
              className={`absolute w-4 h-[1.5px] bg-espresso transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                open ? '-rotate-45' : 'translate-y-1'
              }`}
            />
          </button>
        </div>
      </nav>

      {open && (
        <div
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-30 backdrop-blur-3xl bg-black/80 flex items-center justify-center md:hidden"
        >
          <ul className="flex flex-col items-center gap-8">
            {LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="nav-link text-white/80 hover:text-white font-serif text-4xl transition-colors duration-500"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  )
}
