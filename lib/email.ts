import nodemailer from 'nodemailer'

function getTransporter() {
  const host = process.env.EMAIL_HOST
  const port = process.env.EMAIL_PORT ? Number(process.env.EMAIL_PORT) : undefined
  const user = process.env.EMAIL_USER
  const pass = process.env.EMAIL_PASS

  if (!host || !port || !user || !pass) {
    throw new Error('Configurazione email mancante')
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  })
}

export async function sendContactNotificationEmail(input: {
  nome: string
  email: string
  telefono: string | null
  messaggio: string
  id: string
}) {
  const to = process.env.EMAIL_RECEIPT
  const from = process.env.EMAIL_FROM || process.env.EMAIL_USER
  if (!to || !from) throw new Error('EMAIL_RECEIPT/EMAIL_FROM non configurati')

  const transporter = getTransporter()
  await transporter.sendMail({
    from: `XI TFA Sostegno <${from}>`,
    to,
    subject: `Nuovo contatto da ${input.nome}`,
    html: [
      '<h2>Nuovo messaggio dal sito</h2>',
      `<p><strong>Nome:</strong> ${escapeHtml(input.nome)}</p>`,
      `<p><strong>Email:</strong> ${escapeHtml(input.email)}</p>`,
      `<p><strong>Telefono:</strong> ${escapeHtml(input.telefono || 'Non fornito')}</p>`,
      `<p><strong>Messaggio:</strong></p>`,
      `<pre style="white-space:pre-wrap;font-family:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;background:#f8fafc;border:1px solid #e2e8f0;padding:12px;border-radius:8px;">${escapeHtml(
        input.messaggio,
      )}</pre>`,
      `<p style="color:#64748b;margin-top:16px;">ID: ${escapeHtml(input.id)}</p>`,
    ].join(''),
  })
}

export async function sendContactConfirmationEmail(input: { nome: string; email: string; messaggio: string }) {
  const from = process.env.EMAIL_FROM || process.env.EMAIL_USER
  if (!from) throw new Error('EMAIL_FROM non configurato')

  const transporter = getTransporter()
  await transporter.sendMail({
    from: `XI TFA Sostegno <${from}>`,
    to: input.email,
    subject: 'Messaggio ricevuto - XI TFA Sostegno',
    html: [
      `<h2>Grazie per il tuo contatto, ${escapeHtml(input.nome)}.</h2>`,
      '<p>Abbiamo ricevuto il tuo messaggio e ti risponderemo entro 24–48 ore.</p>',
      '<p><strong>Messaggio ricevuto:</strong></p>',
      `<pre style="white-space:pre-wrap;font-family:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;background:#f8fafc;border:1px solid #e2e8f0;padding:12px;border-radius:8px;">${escapeHtml(
        input.messaggio,
      )}</pre>`,
      '<p style="color:#64748b;margin-top:16px;">Cordiali saluti,<br/>Team XI TFA Sostegno</p>',
    ].join(''),
  })
}

export async function sendBandiUpdateEmail(input: {
  updatedAt: string
  novita: Array<{
    ateneo: string
    dataPubblicazione: string
    scadenza: string
    link: string
    iscrizionePossibile: boolean
  }>
}) {
  const to = process.env.BANDI_NOTIFY_TO || process.env.EMAIL_RECEIPT
  const from = process.env.EMAIL_FROM || process.env.EMAIL_USER
  if (!to || !from) throw new Error('BANDI_NOTIFY_TO/EMAIL_RECEIPT o EMAIL_FROM non configurati')

  const transporter = getTransporter()

  const rows = input.novita
    .map((n) => {
      const possibile = n.iscrizionePossibile ? 'Sì (sezione iscrizione/domanda rilevata)' : 'Non indicato'
      return [
        '<tr>',
        `<td style="padding:8px;border:1px solid #e2e8f0;"><strong>${escapeHtml(n.ateneo)}</strong></td>`,
        `<td style="padding:8px;border:1px solid #e2e8f0;">${escapeHtml(n.dataPubblicazione)}</td>`,
        `<td style="padding:8px;border:1px solid #e2e8f0;">${escapeHtml(n.scadenza)}</td>`,
        `<td style="padding:8px;border:1px solid #e2e8f0;"><a href="${escapeHtml(n.link)}">${escapeHtml(n.link)}</a></td>`,
        `<td style="padding:8px;border:1px solid #e2e8f0;">${escapeHtml(possibile)}</td>`,
        '</tr>',
      ].join('')
    })
    .join('')

  await transporter.sendMail({
    from: `XI TFA Sostegno <${from}>`,
    to,
    subject: `Novità bando TFA sostegno (monitoraggio)`,
    html: [
      `<h2>Novità rilevate – Monitoraggio bandi Roma-Cassino</h2>`,
      `<p><strong>Ultimo aggiornamento:</strong> ${escapeHtml(input.updatedAt)}</p>`,
      '<table style="border-collapse:collapse;width:100%;">',
      '<thead><tr>',
      '<th style="text-align:left;padding:8px;border:1px solid #e2e8f0;">Ateneo</th>',
      '<th style="text-align:left;padding:8px;border:1px solid #e2e8f0;">Pubblicazione</th>',
      '<th style="text-align:left;padding:8px;border:1px solid #e2e8f0;">Scadenza</th>',
      '<th style="text-align:left;padding:8px;border:1px solid #e2e8f0;">Link ufficiale</th>',
      '<th style="text-align:left;padding:8px;border:1px solid #e2e8f0;">Domanda possibile</th>',
      '</tr></thead>',
      `<tbody>${rows}</tbody>`,
      '</table>',
    ].join(''),
  })
}

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')
}
