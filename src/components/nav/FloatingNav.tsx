import { useRef, useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { gsap, useGSAP } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useTheme } from '../../context/ThemeContext'
import { Sun, Moon } from '@phosphor-icons/react'

const LINKS = [
  { label: 'Collections', to: '/' },
  { label: 'Journal', to: '/journal' },
  { label: 'Lookbook', to: '/lookbook' },
  { label: 'Atelier', to: '/atelier' },
  { label: 'Contact', to: '/contact' },
]

export default function FloatingNav() {
  const [open, setOpen] = useState(false)
  const overlayRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { theme, toggleTheme } = useTheme()
  const location = useLocation()

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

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
        <div className="backdrop-blur-2xl bg-white/70 dark:bg-espresso/80 rounded-full px-4 md:px-6 py-2.5 md:py-3 ring-1 ring-warm-border/30 dark:ring-warm-cream/10 shadow-[0_8px_32px_rgba(28,25,23,0.04)] flex items-center gap-2 md:gap-4">
          <span className="font-serif text-espresso dark:text-warm-cream font-semibold text-sm tracking-wide">
            ATELIER
          </span>
          <div className="hidden md:flex items-center gap-6">
            {LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className={`font-sans text-xs font-medium tracking-wider uppercase transition-colors duration-500 ${
                  location.pathname === link.to
                    ? 'text-espresso dark:text-warm-cream'
                    : 'text-espresso/60 dark:text-warm-cream/50 hover:text-espresso dark:hover:text-warm-cream'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <button
            onClick={toggleTheme}
            className="w-8 h-8 rounded-full flex items-center justify-center text-espresso/50 dark:text-warm-cream/50 hover:text-espresso dark:hover:text-warm-cream transition-colors duration-300"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" weight="light" /> : <Moon className="w-4 h-4" weight="light" />}
          </button>
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden relative min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            <span
              className={`absolute w-4 h-[1.5px] bg-espresso dark:bg-warm-cream transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                open ? 'rotate-45' : '-translate-y-1'
              }`}
            />
            <span
              className={`absolute w-4 h-[1.5px] bg-espresso dark:bg-warm-cream transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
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
                <Link
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className="nav-link text-white/80 hover:text-white font-serif text-4xl transition-colors duration-500"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  )
}
