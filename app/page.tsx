import { ClipboardList, Gavel, UserCheck } from 'lucide-react'
import Accordion from '@/components/Accordion'
import Card from '@/components/Card'

export default function Home() {
  const datiTFA = {
    posti: 30241,
    annoAccademico: '2025/2026',
    durata: '8-9 mesi',
    ore: 1500,
    cfuFinali: 60,
    dataDecreto: 'Maggio-Giugno 2026',
    dataCorsi: 'Settembre 2026',
  }

  return (
    <div className="bg-appbg dark:bg-dark-bg">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
        <section className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-dark-card sm:p-10">
          <div className="absolute -right-28 -top-28 h-64 w-64 rounded-full bg-primary/10 blur-2xl dark:bg-secondary/10" />
          <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-secondary/10 px-3 py-1 text-xs font-semibold text-secondary dark:bg-secondary/15">
                <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                {datiTFA.posti.toLocaleString('it-IT')} posti autorizzati dal MUR
              </div>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-apptext dark:text-dark-text sm:text-4xl">
                XI TFA Sostegno – Scuole Superiori
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 dark:text-dark-muted sm:text-base">
                Tutte le info per partecipare al ciclo {datiTFA.annoAccademico}: requisiti, prove, scadenze, iscrizione e
                riferimenti normativi.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href="/requisiti"
                  className="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-dark hover:shadow-md dark:bg-primary dark:hover:bg-primary-dark"
                >
                  Vai ai Requisiti
                </a>
                <a
                  href="/scadenze"
                  className="inline-flex items-center justify-center rounded-lg bg-secondary px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-secondary-dark hover:shadow-md dark:bg-secondary dark:hover:bg-secondary-dark"
                >
                  Consulta Scadenze
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {[
                  { label: 'Durata', value: datiTFA.durata },
                  { label: 'Ore totali', value: String(datiTFA.ore) },
                  { label: 'CFU finali', value: String(datiTFA.cfuFinali) },
                  { label: 'Avvio previsto', value: datiTFA.dataCorsi },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/30"
                  >
                    <div className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-dark-muted">
                      {item.label}
                    </div>
                    <div className="mt-1 text-sm font-semibold text-apptext dark:text-dark-text">{item.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mt-10">
          <div className="grid gap-4 md:grid-cols-3">
            <Card
              title="Normativa"
              description="Legislazione e decreto ministeriale"
              href="/normativa"
              icon={<Gavel className="h-5 w-5" />}
              note={
                <span className="text-xs font-semibold text-primary dark:text-secondary">
                  Include: tfa-sostegno-secondaria-normativa.html
                </span>
              }
            />
            <Card
              title="Requisiti"
              description="Titoli di accesso per scuola secondaria"
              href="/requisiti"
              icon={<UserCheck className="h-5 w-5" />}
            />
            <Card
              title="Prove"
              description="3 prove di ammissione (preselettiva, scritta, orale)"
              href="/prove"
              icon={<ClipboardList className="h-5 w-5" />}
            />
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="text-lg font-extrabold tracking-tight text-apptext dark:text-dark-text">Scadenze in evidenza</h2>
            <div className="mt-4 rounded-lg bg-white p-6 shadow-md dark:bg-dark-card">
              <ol className="relative space-y-5 border-l border-slate-200 pl-5 dark:border-slate-700">
                {[
                  { when: datiTFA.dataDecreto, what: 'Decreto MUR' },
                  { when: 'Giugno-Luglio 2026', what: 'Bandi università' },
                  { when: 'Settembre 2026', what: 'Avvio corsi' },
                  { when: 'Giugno 2027', what: 'Conclusione' },
                ].map((t) => (
                  <li key={t.when} className="relative">
                    <span className="absolute -left-[29px] top-1 h-3 w-3 rounded-full bg-secondary ring-4 ring-white dark:ring-dark-card" />
                    <div className="text-sm font-semibold text-apptext dark:text-dark-text">{t.when}</div>
                    <div className="text-sm text-slate-600 dark:text-dark-muted">{t.what}</div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="lg:col-span-6">
            <h2 className="text-lg font-extrabold tracking-tight text-apptext dark:text-dark-text">FAQ rapide</h2>
            <div className="mt-4 space-y-3">
              <Accordion
                items={[
                  {
                    question: 'Quali sono i requisiti per scuola secondaria?',
                    answer:
                      "Dipende dalla tua classe di concorso: abilitazione, laurea coerente o titolo AFAM. Trovi la sintesi nella pagina Requisiti.",
                  },
                  {
                    question: 'Come si iscrive al TFA?',
                    answer: "L’iscrizione avviene online sui portali delle singole università dopo la pubblicazione dei bandi.",
                  },
                  {
                    question: 'Chi è esonerato dalla preselezione?',
                    answer:
                      'In alcuni casi (es. disabilità ≥ 80%, specifiche casistiche di servizio o precedenti selezioni) sono previsti esoneri.',
                  },
                ]}
              />
              <a
                href="/faq"
                className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-apptext hover:bg-slate-50 dark:border-slate-700 dark:bg-dark-card dark:text-dark-text dark:hover:bg-slate-800/40"
              >
                Vai a tutte le FAQ
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
