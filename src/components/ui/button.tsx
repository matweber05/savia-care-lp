import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-full whitespace-nowrap text-sm font-semibold transition-all cursor-pointer [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'bg-linear-to-r from-brand-cyan to-brand-green text-navy-950 hover:brightness-110',
        outline: 'border border-white/30 text-white hover:bg-white/10',
        dark: 'bg-navy-900 text-white hover:bg-navy-800',
        ghost: 'border border-navy-900/20 text-navy-900 hover:bg-navy-900/5',
      },
      size: { default: 'h-11 px-6', lg: 'h-13 px-6 text-base sm:px-8', sm: 'h-9 px-4' },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
)

export function Button({ className, variant, size, asChild, ...props }: ComponentProps<'button'> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : 'button'
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />
}
