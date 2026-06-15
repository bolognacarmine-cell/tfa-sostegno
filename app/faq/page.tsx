import type { Metadata } from 'next'
import { HelpCircle } from 'lucide-react'
import Accordion from '@/components/Accordion'

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Domande frequenti sul XI ciclo TFA Sostegno: requisiti, prove, esoneri, scadenze.',
}

const items = [
  {
    question: 'Quali sono i requisiti per scuola secondaria?',
    answer:
      'I requisiti dipendono dalla tua classe di concorso: abilitazione, laurea coerente (o AFAM) e requisiti specifici per ITP fino a fine 2026. Consulta la pagina Requisiti per la sintesi.',
  },
  {
    question: 'Come si iscrive al TFA?',
    answer: 'La domanda si presenta online tramite i portali delle singole università, dopo la pubblicazione dei bandi.',
  },
  {
    question: 'Chi è esonerato dalla preselezione?',
    answer:
      'Sono previsti esoneri per alcune casistiche, ad esempio disabilità pari o superiore all’80% e specifiche condizioni legate a selezioni/servizi pregressi.',
  },
  {
    question: 'Quante prove devo superare?',
    answer: 'In genere 3 prove: preselettiva, scritta e orale. Le modalità esatte sono definite dagli atenei in coerenza con la normativa.',
  },
  {
    question: 'Qual è la durata del corso?',
    answer: 'Indicativamente 8–9 mesi, per un totale di 1.500 ore e 60 CFU complessivi.',
  },
  {
    question: 'Cosa faccio dopo il TFA?',
    answer:
      'Al termine, ottieni la specializzazione sul sostegno. Le modalità di utilizzo nel reclutamento dipendono dalla normativa vigente e dai bandi.',
  },
  {
    question: 'Devo avere i 24 CFU?',
    answer: 'Non sono più richiesti come requisito generale di accesso; verifica comunque eventuali specifiche nei bandi degli atenei.',
  },
  {
    question: 'Quando esce il bando nazionale?',
    answer:
      'Le tempistiche sono legate al decreto ministeriale e ai bandi degli atenei. Nel 2026 le indicazioni erano per Maggio-Giugno (decreto) e Giugno-Luglio (bandi).',
  },
]

export default function FAQPage() {
  return (
    <div className="bg-appbg dark:bg-dark-bg">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 rounded-lg bg-primary/10 p-2 text-primary dark:bg-secondary/10 dark:text-secondary">
            <HelpCircle className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-apptext dark:text-dark-text sm:text-3xl">
              Domande Frequenti
            </h1>
            <p className="mt-2 max-w-3xl text-sm text-slate-600 dark:text-dark-muted">
              Risposte rapide ai dubbi più comuni su requisiti, prove, iscrizione e scadenze.
            </p>
          </div>
        </div>

        <div className="mt-8">
          <Accordion items={items} />
        </div>
      </div>
    </div>
  )
}

