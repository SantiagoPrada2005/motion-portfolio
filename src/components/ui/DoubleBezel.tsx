import { type ReactNode } from 'react'

interface DoubleBezelProps {
  children: ReactNode
  className?: string
  as?: 'div' | 'article' | 'section'
}

export default function DoubleBezel({
  children,
  className = '',
  as: Tag = 'div',
}: DoubleBezelProps) {
  return (
    <Tag
      className={`p-1.5 rounded-[2rem] bg-warm-stone/30 dark:bg-espresso/20 ring-1 ring-warm-border/40 dark:ring-warm-cream/10 ${className}`}
    >
      <div className="bg-white dark:bg-espresso rounded-[calc(2rem-0.375rem)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)] p-6 h-full">
        {children}
      </div>
    </Tag>
  )
}
