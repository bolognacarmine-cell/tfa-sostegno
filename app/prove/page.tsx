import type { Metadata } from 'next'
import { ClipboardCheck, MessageSquareText, Timer } from 'lucide-react'
import Card from '@/components/Card'

export const metadata: Metadata = {
  title: 'Prove',
  description: 'Le 3 prove per accedere al TFA: preselettiva, scritta e colloquio orale.',
}

const primaProva = {
  titolo: 'Prima Prova - Test Preselettivo',
  tipo: 'Test a risposta multipla (computer based)',
  durata: '120 minuti',
  quesiti: '60 quesiti, 5 risposte di cui 1 corretta',
  argomenti: [
    'Comprensione testo',
    'Empatia / intelligenza emotiva',
    'Pensiero divergente',
    'Didattica inclusiva',
    'Legislazione scolastica',
  ],
  punteggio: '0,50 per risposta corretta',
  minimo: '21/30 per superare',
}

export default function ProvePage() {
  return (
    <div className="bg-appbg dark:bg-dark-bg">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-2xl font-extrabold tracking-tight text-apptext dark:text-dark-text sm:text-3xl">
          Le 3 Prove per Accedere al TFA
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600 dark:text-dark-muted">
          Il percorso di selezione prevede una prova preselettiva, una prova scritta e un colloquio orale.
        </p>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          <div className="rounded-lg bg-white p-6 shadow-md dark:bg-dark-card">
            <div className="flex items-center gap-2 text-sm font-semibold text-apptext dark:text-dark-text">
              <Timer className="h-4 w-4 text-primary dark:text-secondary" />
              {primaProva.titolo}
            </div>
            <div className="mt-2 text-sm text-slate-600 dark:text-dark-muted">{primaProva.tipo}</div>

            <dl className="mt-4 space-y-2 text-sm">
              {[
                ['Durata', primaProva.durata],
                ['Struttura', primaProva.quesiti],
                ['Punteggio', primaProva.punteggio],
                ['Minimo', primaProva.minimo],
              ].map(([k, v]) => (
                <div key={k} className="flex items-start justify-between gap-3">
                  <dt className="text-slate-500 dark:text-dark-muted">{k}</dt>
                  <dd className="font-semibold text-apptext dark:text-dark-text">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-4 text-sm font-semibold text-apptext dark:text-dark-text">Argomenti</div>
            <ul className="mt-2 space-y-1 text-sm text-slate-600 dark:text-dark-muted">
              {primaProva.argomenti.map((a) => (
                <li key={a} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>

          <Card
            title="Seconda Prova - Scritta"
            description="Risposte aperte. Ammessi: 2x il numero di posti disponibili + idonei precedenti."
            icon={<ClipboardCheck className="h-5 w-5" />}
          />

          <Card
            title="Terza Prova - Colloquio Orale"
            description="Competenze normative, pedagogiche e relazionali. Valuta la conoscenza normativa sull'inclusione scolastica."
            icon={<MessageSquareText className="h-5 w-5" />}
          />
        </div>

        <div className="mt-8 rounded-lg border border-slate-200 bg-white p-5 text-sm text-slate-700 shadow-sm dark:border-slate-800 dark:bg-dark-card dark:text-dark-text">
          Valutazione finale: media aritmetica delle 3 prove, minimo 21/30 per ogni prova.
        </div>
      </div>
    </div>
  )
}

