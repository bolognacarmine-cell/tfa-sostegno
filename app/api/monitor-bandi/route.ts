import fs from 'fs/promises'
import path from 'path'
import mongoose from 'mongoose'
import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/db'
import { sendBandiUpdateEmail } from '@/lib/email'
import { monitorBandi, type BandoInfo } from '@/lib/monitorBandi'

export const runtime = 'nodejs'

export async function POST() {
  const result = await monitorBandi()

  const filePath = path.join(process.cwd(), 'public', 'tfa-sostegno-xi-ciclo-superiori-materiali.html')
  const before = await fs.readFile(filePath, 'utf8')
  const section = renderSection(result.updatedAt, result.bandi)
  const after = replaceSection(before, section)
  await fs.writeFile(filePath, after, 'utf8')

  await connectDB()
  const col = mongoose.connection.collection('bandi_monitor_state')
  const existingCount = await col.countDocuments({})
  const isBaseline = existingCount === 0

  const novita: Array<{
    ateneo: string
    dataPubblicazione: string
    scadenza: string
    link: string
    iscrizionePossibile: boolean
  }> = []

  for (const b of result.bandi) {
    const prev = (await col.findOne({ key: b.key })) as { signature?: string } | null
    const changed = prev?.signature && prev.signature !== b.signature

    if (!isBaseline && changed) {
      novita.push({
        ateneo: b.nomeAteneo,
        dataPubblicazione: b.dataPubblicazione,
        scadenza: b.scadenzaDomanda,
        link: b.linkBando,
        iscrizionePossibile: b.iscrizionePossibile,
      })
    }

    await col.updateOne(
      { key: b.key },
      { $set: { key: b.key, signature: b.signature, updatedAt: new Date(), payload: publicPayload(b) } },
      { upsert: true },
    )
  }

  if (novita.length) {
    await sendBandiUpdateEmail({ updatedAt: result.updatedAt, novita })
  }

  return NextResponse.json({
    ok: true,
    updatedAt: result.updatedAt,
    baseline: isBaseline,
    novita: novita.length,
    file: '/tfa-sostegno-xi-ciclo-superiori-materiali.html',
  })
}

function replaceSection(html: string, section: string) {
  const re = /<section id="monitoraggio-bandi-roma-cassino"[\s\S]*?<\/section>/i
  if (re.test(html)) return html.replace(re, section)
  const bodyClose = html.lastIndexOf('</body>')
  if (bodyClose === -1) return `${html}\n${section}\n`
  return `${html.slice(0, bodyClose)}\n${section}\n${html.slice(bodyClose)}`
}

function renderSection(updatedAt: string, bandi: BandoInfo[]) {
  const articles = bandi
    .map((b) => {
      const badgeClass = b.statoBando === 'pubblicato' ? 'badge ok' : 'badge no'
      return [
        `<article class="ateneo" data-key="${escapeAttr(b.key)}">`,
        `<h3>${escapeHtml(b.nomeAteneo)}</h3>`,
        `<div class="meta">Ultimo aggiornamento ateneo: ${escapeHtml(b.ultimoAggiornamento)}</div>`,
        '<dl>',
        '<dt>Stato bando</dt>',
        `<dd><span class="${badgeClass}">${escapeHtml(b.statoBando)}</span></dd>`,
        '<dt>Link bando</dt>',
        `<dd>${renderLinkOrText(b.linkBando)}</dd>`,
        '<dt>Data pubblicazione</dt>',
        `<dd>${escapeHtml(b.dataPubblicazione)}</dd>`,
        '<dt>Scadenza domanda</dt>',
        `<dd>${escapeHtml(b.scadenzaDomanda)}</dd>`,
        '<dt>Modalità di iscrizione</dt>',
        `<dd>${escapeHtml(b.modalitaIscrizione)}</dd>`,
        '<dt>Piattaforma / portale</dt>',
        `<dd>${escapeHtml(b.piattaforma)}</dd>`,
        '<dt>Documenti richiesti</dt>',
        `<dd>${escapeHtml(b.documentiRichiesti)}</dd>`,
        '<dt>Requisiti di accesso</dt>',
        `<dd>${escapeHtml(b.requisitiAccesso)}</dd>`,
        '<dt>Posti (II grado)</dt>',
        `<dd>${escapeHtml(b.postiSecondariaII)}</dd>`,
        '<dt>Costi / contributi</dt>',
        `<dd>${escapeHtml(b.costi)}</dd>`,
        '<dt>Date prove</dt>',
        `<dd>${escapeHtml(b.dateProve)}</dd>`,
        '<dt>Riserve</dt>',
        `<dd>${escapeHtml(b.riserve)}</dd>`,
        '<dt>Accessi diretti</dt>',
        `<dd>${escapeHtml(b.accessiDiretti)}</dd>`,
        '<dt>Soprannumerari</dt>',
        `<dd>${escapeHtml(b.soprannumerari)}</dd>`,
        '<dt>Allegati ufficiali</dt>',
        `<dd>${renderAllegati(b.allegati)}</dd>`,
        '<dt>Note operative</dt>',
        `<dd>${escapeHtml(b.note)}</dd>`,
        '</dl>',
        '</article>',
      ].join('')
    })
    .join('')

  return [
    '<section id="monitoraggio-bandi-roma-cassino" style="margin-top: 18px">',
    '<h2 style="margin: 0; font-size: 18px; letter-spacing: -0.01em">Monitoraggio bandi Roma-Cassino</h2>',
    `<div class="meta"><strong>Ultimo aggiornamento:</strong> ${escapeHtml(updatedAt)}</div>`,
    `<div class="grid">${articles}</div>`,
    '</section>',
  ].join('')
}

function renderLinkOrText(value: string) {
  if (value === 'non ancora pubblicato') return escapeHtml(value)
  if (!/^https?:\/\//i.test(value)) return escapeHtml(value)
  return `<a href="${escapeAttr(value)}" target="_blank" rel="noreferrer">${escapeHtml(value)}</a>`
}

function renderAllegati(value: string) {
  if (value === 'non ancora pubblicato' || value === 'non indicato nel bando') return escapeHtml(value)
  const lines = value.split('\n').map((s) => s.trim()).filter(Boolean)
  if (!lines.length) return 'non indicato nel bando'
  const items = lines
    .slice(0, 12)
    .map((u) => `<li><a href="${escapeAttr(u)}" target="_blank" rel="noreferrer">${escapeHtml(u)}</a></li>`)
    .join('')
  return `<ul style="margin:0;padding-left:18px;">${items}</ul>`
}

function publicPayload(b: BandoInfo) {
  return {
    statoBando: b.statoBando,
    linkBando: b.linkBando,
    dataPubblicazione: b.dataPubblicazione,
    scadenzaDomanda: b.scadenzaDomanda,
    iscrizionePossibile: b.iscrizionePossibile,
  }
}

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')
}

function escapeAttr(value: string) {
  return escapeHtml(value)
}

