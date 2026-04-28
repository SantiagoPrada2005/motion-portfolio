import { type ReactNode } from 'react'
import { ArrowUpRight } from '@phosphor-icons/react'

interface ButtonInButtonProps {
  children: ReactNode
  href?: string
  variant?: 'primary' | 'secondary'
}

export default function ButtonInButton({
  children,
  href = '#',
  variant = 'primary',
}: ButtonInButtonProps) {
  const base =
    'group inline-flex items-center gap-3 rounded-full px-6 py-3 font-sans font-medium text-sm transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-warm-gold'

  const variants = {
    primary:
      'bg-espresso text-white hover:bg-espresso/90',
    secondary:
      'bg-transparent text-espresso ring-1 ring-espresso/20 hover:ring-espresso/40',
  }

  return (
    <a href={href} className={`${base} ${variants[variant]}`}>
      {children}
      <span className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-1 group-hover:-translate-y-[1px] group-hover:scale-105">
        <ArrowUpRight className="w-4 h-4" weight="light" />
      </span>
    </a>
  )
}
