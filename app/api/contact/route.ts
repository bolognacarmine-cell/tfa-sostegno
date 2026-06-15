import crypto from 'crypto'
import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/db'
import { sendContactConfirmationEmail, sendContactNotificationEmail } from '@/lib/email'
import Contact from '@/models/Contact'

type Input = {
  nome?: unknown
  email?: unknown
  telefono?: unknown
  messaggio?: unknown
}

function isNonEmptyString(v: unknown): v is string {
  return typeof v === 'string' && v.trim().length > 0
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Input

    if (!isNonEmptyString(body.nome) || body.nome.trim().length < 2) {
      return NextResponse.json({ ok: false, error: 'Nome non valido' }, { status: 400 })
    }
    if (!isNonEmptyString(body.email) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim())) {
      return NextResponse.json({ ok: false, error: 'Email non valida' }, { status: 400 })
    }
    if (!isNonEmptyString(body.messaggio) || body.messaggio.trim().length < 10) {
      return NextResponse.json({ ok: false, error: 'Messaggio non valido (min 10 caratteri)' }, { status: 400 })
    }

    const nome = body.nome.trim()
    const email = body.email.trim()
    const telefono = isNonEmptyString(body.telefono) ? body.telefono.trim() : null
    const messaggio = body.messaggio.trim()

    const userAgent = req.headers.get('user-agent')

    const ip =
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      req.headers.get('x-real-ip')?.trim() ||
      null
    const ipHash = ip ? crypto.createHash('sha256').update(ip).digest('hex') : null

    await connectDB()
    const created = await Contact.create({ nome, email, telefono, messaggio, userAgent, ipHash })

    await Promise.all([
      sendContactNotificationEmail({ nome, email, telefono, messaggio, id: String(created._id) }),
      sendContactConfirmationEmail({ nome, email, messaggio }),
    ])

    return NextResponse.json({ ok: true, id: String(created._id) }, { status: 200 })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Errore interno'
    return NextResponse.json({ ok: false, error: message }, { status: 500 })
  }
}
