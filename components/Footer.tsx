import Link from 'next/link'

const links = [
  { href: 'https://www.mur.gov.it/', label: 'MUR' },
  { href: 'https://www.istruzione.it/', label: 'MIM' },
]

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-dark-bg">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <div className="text-sm font-semibold text-apptext dark:text-dark-text">2026 XI TFA Sostegno</div>
          <div className="text-xs text-slate-500 dark:text-dark-muted">Aggiornamento: Giugno 2026</div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 hover:text-primary dark:text-dark-text dark:hover:bg-slate-800/60 dark:hover:text-secondary"
            >
              {l.label}
            </Link>
          ))}
          <div className="text-xs text-slate-500 dark:text-dark-muted">© {new Date().getFullYear()}</div>
        </div>
      </div>
    </footer>
  )
}
