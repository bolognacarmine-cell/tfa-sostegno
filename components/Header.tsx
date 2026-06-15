'use client'

import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import DarkModeToggle from '@/components/DarkModeToggle'

const links = [
  { href: '/', label: 'Home' },
  { href: '/normativa', label: 'Normativa' },
  { href: '/requisiti', label: 'Requisiti' },
  { href: '/prove', label: 'Prove' },
  { href: '/scadenze', label: 'Scadenze' },
  { href: '/iscrizione', label: 'Iscrizione' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contatti', label: 'Contatti' },
]

export default function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => setOpen(false), [pathname])

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/85 backdrop-blur dark:border-slate-800 dark:bg-dark-bg/85">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-white shadow-sm dark:bg-secondary">
            <span className="text-sm font-extrabold">XI</span>
          </div>
          <div className="leading-tight">
            <div className="text-sm font-extrabold tracking-tight text-apptext dark:text-dark-text">TFA Sostegno</div>
            <div className="text-xs text-slate-500 dark:text-dark-muted">Scuole Superiori</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => {
            const active = pathname === l.href
            return (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  'rounded-lg px-3 py-2 text-sm font-semibold transition-colors',
                  active
                    ? 'bg-slate-100 text-primary dark:bg-slate-800/60 dark:text-secondary'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-primary dark:text-dark-text dark:hover:bg-slate-800/60 dark:hover:text-secondary',
                )}
              >
                {l.label}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <DarkModeToggle />
          <button
            type="button"
            aria-label={open ? 'Chiudi menu' : 'Apri menu'}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-900 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div className={cn('border-t border-slate-200 dark:border-slate-800 md:hidden', open ? 'block' : 'hidden')}>
        <div className="mx-auto grid max-w-6xl gap-1 px-4 py-3">
          {links.map((l) => {
            const active = pathname === l.href
            return (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  'rounded-lg px-3 py-2 text-sm font-semibold transition-colors',
                  active
                    ? 'bg-slate-100 text-primary dark:bg-slate-800/60 dark:text-secondary'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-primary dark:text-dark-text dark:hover:bg-slate-800/60 dark:hover:text-secondary',
                )}
              >
                {l.label}
              </Link>
            )
          })}
        </div>
      </div>
    </header>
  )
}
