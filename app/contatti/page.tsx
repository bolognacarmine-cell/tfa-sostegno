import type { Metadata } from 'next'
import { Mail, Phone } from 'lucide-react'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  title: 'Contatti',
  description: 'Contatta il team XI TFA Sostegno per informazioni su requisiti, prove e scadenze.',
}

export default function ContattiPage() {
  return (
    <div className="bg-appbg dark:bg-dark-bg">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-2xl font-extrabold tracking-tight text-apptext dark:text-dark-text sm:text-3xl">Contattaci</h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-dark-muted">
            Hai domande sul XI TFA Sostegno? Invia un messaggio: ti risponderemo entro 24–48 ore.
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-2">
          <div className="space-y-4">
            <div className="rounded-lg bg-white p-6 shadow-md dark:bg-dark-card">
              <div className="text-sm font-semibold text-apptext dark:text-dark-text">Informazioni</div>
              <div className="mt-3 space-y-3 text-sm text-slate-600 dark:text-dark-muted">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 text-primary dark:text-secondary" />
                  <div>
                    <div className="font-semibold text-apptext dark:text-dark-text">Email</div>
                    <div>Il form invia una notifica all’indirizzo configurato in EMAIL_RECEIPT.</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 text-primary dark:text-secondary" />
                  <div>
                    <div className="font-semibold text-apptext dark:text-dark-text">Telefono</div>
                    <div>Facoltativo: puoi indicarlo nel form per essere ricontattato.</div>
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-900/30">
                  I messaggi vengono salvati su MongoDB nella collezione <span className="font-semibold">contacts</span>.
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-lg bg-white p-6 shadow-md dark:bg-dark-card">
            <div className="text-sm font-semibold text-apptext dark:text-dark-text">Invia un messaggio</div>
            <div className="mt-4">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

