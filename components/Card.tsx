import Link from 'next/link'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export type CardProps = {
  title: string
  description?: string
  href?: string
  icon?: ReactNode
  note?: ReactNode
  className?: string
}

export default function Card({ title, description, href, icon, note, className }: CardProps) {
  const content = (
    <div
      className={cn(
        'rounded-lg bg-white p-6 shadow-md transition-shadow hover:shadow-lg dark:bg-dark-card',
        className,
      )}
    >
      <div className="flex items-start gap-3">
        {icon ? <div className="mt-0.5 text-primary dark:text-secondary">{icon}</div> : null}
        <div className="min-w-0">
          <div className="text-base font-semibold text-apptext dark:text-dark-text">{title}</div>
          {description ? (
            <div className="mt-1 text-sm text-slate-600 dark:text-dark-muted">{description}</div>
          ) : null}
          {note ? <div className="mt-3 text-sm text-slate-600 dark:text-dark-muted">{note}</div> : null}
        </div>
      </div>
    </div>
  )

  if (!href) return content

  return (
    <Link href={href} className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
      {content}
    </Link>
  )
}
