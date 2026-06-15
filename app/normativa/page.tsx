import type { Metadata } from 'next'
import { Download, Gavel } from 'lucide-react'
import Button from '@/components/Button'
import Card from '@/components/Card'

export const metadata: Metadata = {
  title: 'Normativa',
  description: 'Legislazione TFA Sostegno – Secondaria: riferimenti e download normativa completa.',
}

const riferimenti = [
  { title: 'DM 8 febbraio 2019, n. 92', description: 'Percorsi di specializzazione per il sostegno didattico.' },
  { title: 'DM 30 settembre 2011', description: 'Disposizioni generali su TFA e percorsi formativi.' },
  { title: 'Decreto legislativo 13/04/2017 n. 59', description: 'Riordino e revisione della formazione iniziale.' },
  { title: 'Procedura attivazione XI ciclo', description: 'Sintesi procedura e tempistiche (fonte: Tecnica della Scuola).' },
]

export default function NormativaPage() {
  return (
    <div className="bg-appbg dark:bg-dark-bg">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 rounded-lg bg-primary/10 p-2 text-primary dark:bg-secondary/10 dark:text-secondary">
            <Gavel className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-apptext dark:text-dark-text sm:text-3xl">
              Legislazione TFA Sostegno – Secondaria
            </h1>
            <p className="mt-2 max-w-3xl text-sm text-slate-600 dark:text-dark-muted">
              Il MUR ha ufficialmente dato il via libera all&apos;attivazione dell&apos;XI ciclo per l&apos;anno accademico
              2025/2026. Qui trovi i principali riferimenti e un file riepilogativo scaricabile.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {riferimenti.map((r) => (
            <Card key={r.title} title={r.title} description={r.description} />
          ))}
        </div>

        <div className="mt-8 rounded-lg bg-white p-6 shadow-md dark:bg-dark-card">
          <div className="text-sm font-semibold text-apptext dark:text-dark-text">Link principale</div>
          <div className="mt-3">
            <a href="/tfa-sostegno-secondaria-normativa.html" className="inline-flex">
              <Button variant="primary" className="px-6 py-3">
                <Download className="h-4 w-4" />
                Scarica Normativa Completa
              </Button>
            </a>
          </div>
          <div className="mt-3 text-xs text-slate-500 dark:text-dark-muted">
            File locale incluso nel progetto: <span className="font-semibold">public/tfa-sostegno-secondaria-normativa.html</span>
          </div>
        </div>
      </div>
    </div>
  )
}
