import { useRef } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import ButtonInButton from '../ui/ButtonInButton'

const FOOTER_LINKS = {
  Collections: ['Avant', 'Obsidian', 'Arc', 'Trapezoid'],
  Atelier: ['Process', 'Materials', 'Heritage', 'Journal'],
  Contact: ['New York', 'Milano', 'Tokyo', 'Inquiries'],
}

export default function MonumentalFooter() {
  const footerRef = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      if (reduced) {
        gsap.set('.footer-anim', { y: 0, opacity: 1 })
        return
      }

      gsap.fromTo(
        '.footer-anim',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      )
    },
    { scope: footerRef, dependencies: [reduced], revertOnUpdate: true }
  )

  return (
    <footer id="contact" ref={footerRef} className="bg-espresso dark:bg-black text-white py-20 md:py-40 px-6">
      <div className="max-w-5xl mx-auto text-center mb-24">
        <h2 className="footer-anim font-serif text-4xl md:text-6xl font-bold leading-[1.05] mb-8">
          Begin Your<br />Collection
        </h2>
        <p className="footer-anim font-sans text-white/50 text-lg max-w-md mx-auto mb-12">
          Schedule a private showroom visit or request a personal consultation with our design team.
        </p>
        <div className="footer-anim">
          <ButtonInButton>Schedule a Visit</ButtonInButton>
        </div>
      </div>

      <div className="footer-anim max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-24">
        <div className="col-span-2 md:col-span-1">
          <span className="font-serif text-white font-semibold text-sm tracking-wide">ATELIER</span>
        </div>
        {Object.entries(FOOTER_LINKS).map(([category, links]) => (
          <div key={category}>
            <h4 className="font-sans text-white/40 text-xs uppercase tracking-widest mb-4">{category}</h4>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link}>
                  <a href="#" className="font-sans text-white/60 hover:text-white text-sm transition-colors duration-300">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="footer-anim max-w-5xl mx-auto border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between gap-4">
        <p className="font-sans text-white/30 text-xs">Atelier &copy; {new Date().getFullYear()}. All rights reserved.</p>
        <p className="font-sans text-white/30 text-xs">Registered designs. Lifetime guarantee on all pieces.</p>
      </div>
    </footer>
  )
}
