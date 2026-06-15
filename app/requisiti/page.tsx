import type { Metadata } from 'next'
import { CheckCircle2, GraduationCap } from 'lucide-react'
import Card from '@/components/Card'
import Table from '@/components/Table'

export const metadata: Metadata = {
  title: 'Requisiti',
  description: 'Requisiti per Scuola Secondaria di I e II Grado: titoli di accesso ed esoneri.',
}

const requisitiTable = [
  { requisito: 'Abilitazione', descrizione: "Abilitazione all'insegnamento per classe di concorso" },
  { requisito: 'Laurea Magistrale', descrizione: 'Laurea magistrale/ciclo unico coerente + 24 CFU' },
  { requisito: 'Titolo AFAM', descrizione: 'Diploma II livello AFAM o titolo equipollente' },
  { requisito: 'ITP (fino 2026)', descrizione: 'Diploma ITP coerente (valido fino 31/12/2026)' },
]

const esonerati = [
  'Superato selezione X ciclo ma fuori per mancanza posti',
  '3 anni servizio sostegno senza titolo (ultimi 8 anni)',
  'Disabilità ≥ 80%',
]

export default function RequisitiPage() {
  return (
    <div className="bg-appbg dark:bg-dark-bg">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 rounded-lg bg-primary/10 p-2 text-primary dark:bg-secondary/10 dark:text-secondary">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-apptext dark:text-dark-text sm:text-3xl">
              Requisiti per Scuola Secondaria di I e II Grado
            </h1>
            <p className="mt-2 max-w-3xl text-sm text-slate-600 dark:text-dark-muted">
              Qui trovi una sintesi dei principali titoli di accesso e delle casistiche di esonero dalle prove.
            </p>
          </div>
        </div>

        <div className="mt-8">
          <Table
            columns={[
              { key: 'requisito', label: 'Requisito', className: 'w-[220px]' },
              { key: 'descrizione', label: 'Descrizione' },
            ]}
            data={requisitiTable}
          />
        </div>

        <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-100">
          Nota: Non sono più richiesti i 24 CFU né i 60 CFU abilitanti per partecipare.
        </div>

        <div className="mt-10">
          <h2 className="text-lg font-extrabold tracking-tight text-apptext dark:text-dark-text">Esoneri</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {esonerati.map((text) => (
              <Card
                key={text}
                title={text}
                icon={<CheckCircle2 className="h-5 w-5" />}
                className="p-5"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
