import type { ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'secondary' | 'outline'

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
}

export default function Button({ className, variant = 'primary', disabled, ...props }: ButtonProps) {
  return (
    <button
      disabled={disabled}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-appbg dark:focus-visible:ring-secondary dark:focus-visible:ring-offset-dark-bg',
        disabled && 'cursor-not-allowed opacity-60',
        variant === 'primary' &&
          'bg-primary text-white shadow-sm hover:bg-primary-dark hover:shadow-md dark:bg-primary dark:hover:bg-primary-dark',
        variant === 'secondary' &&
          'bg-secondary text-white shadow-sm hover:bg-secondary-dark hover:shadow-md dark:bg-secondary dark:hover:bg-secondary-dark',
        variant === 'outline' &&
          'border border-slate-300 bg-white text-apptext hover:bg-slate-50 dark:border-slate-700 dark:bg-dark-card dark:text-dark-text dark:hover:bg-slate-800',
        className,
      )}
      {...props}
    />
  )
}
