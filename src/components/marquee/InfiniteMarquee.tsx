import { Chair, Table, Lamp, Books, Bed, Armchair } from '@phosphor-icons/react'

const ICONS = [
  { Icon: Chair, label: 'Seating' },
  { Icon: Table, label: 'Tables' },
  { Icon: Lamp, label: 'Lighting' },
  { Icon: Books, label: 'Shelving' },
  { Icon: Bed, label: 'Beds' },
  { Icon: Armchair, label: 'Lounge' },
]

function MarqueeRow() {
  return (
    <div className="flex gap-12 items-center animate-marquee">
      {[...ICONS, ...ICONS].map(({ Icon, label }, i) => (
        <div key={i} className="flex items-center gap-3 flex-shrink-0">
          <Icon className="w-6 h-6 text-warm-gold" weight="light" />
          <span className="font-sans text-espresso/40 text-sm font-medium uppercase tracking-widest">
            {label}
          </span>
        </div>
      ))}
    </div>
  )
}

export default function InfiniteMarquee() {
  return (
    <section className="py-24 overflow-hidden border-t border-warm-border/30">
      <div className="space-y-8">
        <MarqueeRow />
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-marquee {
            animation: none;
          }
        }
      `}</style>
    </section>
  )
}
