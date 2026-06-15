import type { Metadata } from 'next'
import { CalendarDays } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Scadenze',
  description: 'Calendario XI TFA Sostegno 2026: periodi principali e avvio corsi.',
}

const timeline = [
  { periodo: '23 apr - 7 mag 2026', evento: 'Atenei presentano offerta formativa' },
  { periodo: 'Maggio-Giugno 2026', evento: 'Decreto Ministeriale con ripartizione posti' },
  { periodo: 'Giugno-Luglio 2026', evento: 'Bandi singoli Atenei' },
  { periodo: 'Estate-Autunno 2026', evento: 'Prove di ammissione' },
  { periodo: 'Settembre 2026', evento: 'Avvio corsi' },
  { periodo: 'Giugno 2027', evento: 'Conclusione corsi' },
]

export default function ScadenzePage() {
  return (
    <div className="bg-appbg dark:bg-dark-bg">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 rounded-lg bg-primary/10 p-2 text-primary dark:bg-secondary/10 dark:text-secondary">
            <CalendarDays className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-apptext dark:text-dark-text sm:text-3xl">
              Calendario XI TFA Sostegno 2026
            </h1>
            <p className="mt-2 max-w-3xl text-sm text-slate-600 dark:text-dark-muted">
              Date indicative: le scadenze effettive dipendono dai bandi dei singoli atenei.
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-lg bg-white p-6 shadow-md dark:bg-dark-card">
          <ol className="relative space-y-5 border-l border-slate-200 pl-5 dark:border-slate-700">
            {timeline.map((t) => (
              <li key={t.periodo} className="relative">
                <span className="absolute -left-[29px] top-1 h-3 w-3 rounded-full bg-primary ring-4 ring-white dark:bg-secondary dark:ring-dark-card" />
                <div className="text-sm font-semibold text-apptext dark:text-dark-text">{t.periodo}</div>
                <div className="text-sm text-slate-600 dark:text-dark-muted">{t.evento}</div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-100">
          Bando nazionale MUR ancora non pubblicato (maggio 2026). Monitorare le pagine “Formazione insegnanti” delle università.
        </div>
      </div>
    </div>
  )
}

