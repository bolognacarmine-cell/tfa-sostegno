import type { Metadata } from 'next'
import { ExternalLink, ListChecks } from 'lucide-react'
import Button from '@/components/Button'

export const metadata: Metadata = {
  title: 'Iscrizione',
  description: "Procedura di iscrizione al TFA Sostegno: domanda online, bandi e scadenze.",
}

const steps = [
  'Domanda online sui portali delle singole università',
  'Monitorare pagine “Formazione insegnanti” o “TFA Sostegno”',
  'Attenzione a bandi preventivi (posti non definitivi)',
  'Scadenze: solitamente 15–30 giorni dalla pubblicazione',
]

export default function IscrizionePage() {
  return (
    <div className="bg-appbg dark:bg-dark-bg">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 rounded-lg bg-primary/10 p-2 text-primary dark:bg-secondary/10 dark:text-secondary">
            <ListChecks className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-apptext dark:text-dark-text sm:text-3xl">
              Procedura di Iscrizione
            </h1>
            <p className="mt-2 max-w-3xl text-sm text-slate-600 dark:text-dark-muted">
              La procedura è gestita dai singoli atenei tramite bandi dedicati. Di seguito una traccia operativa.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {steps.map((s, i) => (
            <div key={s} className="rounded-lg bg-white p-6 shadow-md dark:bg-dark-card">
              <div className="flex items-start gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-white dark:bg-secondary">
                  <span className="text-sm font-extrabold">{i + 1}</span>
                </div>
                <div className="text-sm font-semibold text-apptext dark:text-dark-text">{s}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-lg bg-white p-6 shadow-md dark:bg-dark-card">
          <div className="text-sm text-slate-600 dark:text-dark-muted">
            30.241 posti autorizzati nazionalmente; la ripartizione per regione sarà disponibile nel decreto MUR.
          </div>
          <div className="mt-4">
            <a href="https://www.universitaly.it/" target="_blank" rel="noreferrer" className="inline-flex">
              <Button variant="secondary" className="px-6 py-3">
                <ExternalLink className="h-4 w-4" />
                Vai al Bando dell&apos;Università
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

