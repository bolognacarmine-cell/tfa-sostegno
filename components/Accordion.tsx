'use client'

import { ChevronDown } from 'lucide-react'
import { useId, useState } from 'react'
import { cn } from '@/lib/utils'

export type AccordionItem = {
  question: string
  answer: string
}

export default function Accordion({ items, className }: { items: AccordionItem[]; className?: string }) {
  const baseId = useId()
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className={cn('space-y-3', className)}>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx
        const buttonId = `${baseId}-btn-${idx}`
        const panelId = `${baseId}-panel-${idx}`

        return (
          <div key={idx} className="rounded-lg bg-white shadow-sm ring-1 ring-slate-200 dark:bg-dark-card dark:ring-slate-700">
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex((prev) => (prev === idx ? null : idx))}
              className={cn(
                'flex w-full items-center justify-between gap-3 px-4 py-3 text-left',
                'transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:hover:bg-slate-800/40 dark:focus-visible:ring-secondary',
              )}
            >
              <span className="text-sm font-semibold text-apptext dark:text-dark-text">{item.question}</span>
              <ChevronDown
                className={cn(
                  'h-4 w-4 shrink-0 text-slate-600 transition-transform dark:text-dark-muted',
                  isOpen && 'rotate-180',
                )}
              />
            </button>
            <div className={cn('grid transition-all duration-200 ease-out', isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
              <div className="overflow-hidden">
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="px-4 pb-4 text-sm text-slate-600 dark:text-dark-muted"
                >
                  {item.answer}
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
