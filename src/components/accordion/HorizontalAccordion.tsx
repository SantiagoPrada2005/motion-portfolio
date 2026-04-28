import { useState } from 'react'

const PANELS = [
  {
    id: 'materials',
    label: 'Materials',
    title: 'Sourced from the Earth',
    description: 'Every material in our collection is traceable to its origin. Walnut from the Caucasus, marble from Carrara, leather from Santa Croce. We visit each quarry, mill, and tannery twice a year.',
    image: 'https://picsum.photos/seed/material/800/600',
  },
  {
    id: 'process',
    label: 'Process',
    title: 'Hand & Machine in Concert',
    description: 'CNC routers rough the form to within 2mm tolerance. From there, hand tools only. Chisels, cabinet scrapers, and patient eyes guide each surface to completion over days, not minutes.',
    image: 'https://picsum.photos/seed/process/800/600',
  },
  {
    id: 'finish',
    label: 'Finish',
    title: 'Twelve Coats, One Standard',
    description: 'Our oil-and-wax finish is hand-rubbed in twelve coats over six days. It is repairable, renewable, and designed to look better with age — never worse.',
    image: 'https://picsum.photos/seed/finish/800/600',
  },
]

export default function HorizontalAccordion() {
  const [active, setActive] = useState<string | null>(null)

  return (
    <section className="py-32 md:py-48 px-6 max-w-7xl mx-auto">
      <div className="mb-20">
        <span className="inline-block rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-mono font-medium text-warm-gold bg-warm-gold/10 mb-4">
          Process
        </span>
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-espresso leading-[1.1] max-w-xl">
          How a Piece<br />Comes to Life
        </h2>
      </div>

      <div className="flex flex-col md:flex-row gap-2">
        {PANELS.map((panel) => (
          <div
            key={panel.id}
            tabIndex={0}
            role="button"
            aria-expanded={active === panel.id}
            onMouseEnter={() => setActive(panel.id)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(panel.id)}
            onBlur={() => setActive(null)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                setActive(active === panel.id ? null : panel.id)
              }
            }}
            onClick={() => setActive(active === panel.id ? null : panel.id)}
            className={`relative overflow-hidden rounded-[2rem] p-1.5 bg-warm-stone/30 ring-1 ring-warm-border/40 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-warm-gold ${
              active === panel.id ? 'md:flex-[3] flex-[1]' : 'md:flex-[1] flex-[1]'
            }`}
          >
            <div className="bg-white rounded-[calc(2rem-0.375rem)] p-6 md:p-8 h-full min-h-[320px] md:min-h-[450px] flex flex-col justify-between relative overflow-hidden">
              <img
                src={panel.image}
                alt={panel.label}
                loading="lazy"
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  active === panel.id ? 'opacity-15' : 'opacity-0'
                }`}
              />
              <div className="relative z-10">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-warm-gold">{panel.label}</span>
              </div>
              <div className="relative z-10">
                <h3 className={`font-serif text-xl md:text-2xl font-semibold text-espresso mb-2 transition-opacity duration-500 ${active === panel.id ? 'opacity-100' : 'opacity-80'}`}>{panel.title}</h3>
                <p className={`font-sans text-espresso/60 text-sm leading-relaxed transition-all duration-500 ${active === panel.id ? 'opacity-100 max-h-48' : 'opacity-0 max-h-0'}`}>{panel.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
