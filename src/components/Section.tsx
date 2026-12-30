import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function Heading({ eyebrow, title, text, light, as: Tag = 'h2' }: { eyebrow: string; title: ReactNode; text?: string; light?: boolean; as?: 'h1' | 'h2' }) {
  return (
    <div className="max-w-2xl">
      <p className={cn('text-xs font-bold uppercase tracking-[0.22em]', light ? 'text-brand-green' : 'text-brand-blue')}>{eyebrow}</p>
      <Tag className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">{title}</Tag>
      {text && <p className={cn('mt-4 leading-relaxed', light ? 'text-white/70' : 'text-navy-900/70')}>{text}</p>}
    </div>
  )
}
