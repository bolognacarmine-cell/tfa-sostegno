'use client'

import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

export default function DarkModeToggle({ className }: { className?: string }) {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('dark-mode')
    const fromStorage = saved === 'true' || saved === 'false' ? saved === 'true' : null
    const fromMedia = window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false
    const next = fromStorage ?? fromMedia

    document.documentElement.classList.toggle('dark', next)
    setIsDark(next)
  }, [])

  function toggle() {
    setIsDark((prev) => {
      const next = !prev
      document.documentElement.classList.toggle('dark', next)
      localStorage.setItem('dark-mode', String(next))
      return next
    })
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? 'Attiva light mode' : 'Attiva dark mode'}
      className={cn(
        'inline-flex h-10 w-10 items-center justify-center rounded-lg',
        'bg-slate-100 text-slate-800 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700',
        'transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:focus-visible:ring-secondary',
        className,
      )}
    >
      {isDark ? <Sun className="h-5 w-5 text-amber-300" /> : <Moon className="h-5 w-5" />}
    </button>
  )
}
