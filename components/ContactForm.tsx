'use client'

import { useState } from 'react'
import Button from '@/components/Button'

type FormState = {
  nome: string
  email: string
  telefono: string
  messaggio: string
}

type Status =
  | { type: 'idle' }
  | { type: 'loading' }
  | { type: 'error'; message: string }
  | { type: 'success' }

function validate(v: FormState): string | null {
  if (v.nome.trim().length < 2) return 'Il nome è obbligatorio (min 2 caratteri)'
  if (!v.email.trim()) return "L'email è obbligatoria"
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) return 'Email non valida'
  if (v.messaggio.trim().length < 10) return 'Il messaggio deve essere almeno di 10 caratteri'
  return null
}

export default function ContactForm() {
  const [value, setValue] = useState<FormState>({ nome: '', email: '', telefono: '', messaggio: '' })
  const [status, setStatus] = useState<Status>({ type: 'idle' })

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()

    const err = validate(value)
    if (err) {
      setStatus({ type: 'error', message: err })
      return
    }

    setStatus({ type: 'loading' })
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: value.nome.trim(),
          email: value.email.trim(),
          telefono: value.telefono.trim() || null,
          messaggio: value.messaggio.trim(),
        }),
      })

      const data = (await res.json()) as { ok?: boolean; error?: string }
      if (!res.ok || !data.ok) {
        setStatus({ type: 'error', message: data.error || 'Errore durante invio messaggio' })
        return
      }

      setStatus({ type: 'success' })
      setValue({ nome: '', email: '', telefono: '', messaggio: '' })
    } catch {
      setStatus({ type: 'error', message: 'Errore connessione. Riprova più tardi.' })
    }
  }

  if (status.type === 'success') {
    return (
      <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-6 text-center text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-100">
        <div className="text-base font-semibold">Messaggio inviato</div>
        <div className="mt-1 text-sm opacity-90">Grazie. Ti risponderemo entro 24–48 ore.</div>
        <Button className="mt-5" variant="outline" onClick={() => setStatus({ type: 'idle' })}>
          Invia un altro messaggio
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {status.type === 'error' ? (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-200">
          {status.message}
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1">
          <label htmlFor="nome" className="text-sm font-semibold text-apptext dark:text-dark-text">
            Nome completo
          </label>
          <input
            id="nome"
            value={value.nome}
            onChange={(e) => setValue((p) => ({ ...p, nome: e.target.value }))}
            className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-apptext outline-none transition focus:ring-2 focus:ring-primary dark:border-slate-700 dark:bg-dark-card dark:text-dark-text dark:focus:ring-secondary"
            placeholder="Il tuo nome"
            autoComplete="name"
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="email" className="text-sm font-semibold text-apptext dark:text-dark-text">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={value.email}
            onChange={(e) => setValue((p) => ({ ...p, email: e.target.value }))}
            className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-apptext outline-none transition focus:ring-2 focus:ring-primary dark:border-slate-700 dark:bg-dark-card dark:text-dark-text dark:focus:ring-secondary"
            placeholder="tua@email.com"
            autoComplete="email"
          />
        </div>
      </div>

      <div className="space-y-1">
        <label htmlFor="telefono" className="text-sm font-semibold text-apptext dark:text-dark-text">
          Telefono (opzionale)
        </label>
        <input
          id="telefono"
          type="tel"
          value={value.telefono}
          onChange={(e) => setValue((p) => ({ ...p, telefono: e.target.value }))}
          className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-apptext outline-none transition focus:ring-2 focus:ring-primary dark:border-slate-700 dark:bg-dark-card dark:text-dark-text dark:focus:ring-secondary"
          placeholder="+39 ..."
          autoComplete="tel"
        />
      </div>

      <div className="space-y-1">
        <label htmlFor="messaggio" className="text-sm font-semibold text-apptext dark:text-dark-text">
          Messaggio
        </label>
        <textarea
          id="messaggio"
          value={value.messaggio}
          onChange={(e) => setValue((p) => ({ ...p, messaggio: e.target.value }))}
          rows={6}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-apptext outline-none transition focus:ring-2 focus:ring-primary dark:border-slate-700 dark:bg-dark-card dark:text-dark-text dark:focus:ring-secondary"
          placeholder="Scrivi il tuo messaggio..."
        />
      </div>

      <div className="flex items-center justify-between gap-3">
        <div className="text-xs text-slate-500 dark:text-dark-muted">Campi obbligatori: nome, email, messaggio</div>
        <Button type="submit" disabled={status.type === 'loading'} variant="primary" className="min-w-[160px]">
          {status.type === 'loading' ? 'Invio…' : 'Invia'}
        </Button>
      </div>
    </form>
  )
}
