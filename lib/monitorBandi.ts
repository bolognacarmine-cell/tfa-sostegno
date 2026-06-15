import { URL } from 'url'

export type BandoStato = 'pubblicato' | 'non ancora pubblicato'

export type BandoInfo = {
  key: string
  nomeAteneo: string
  statoBando: BandoStato
  ultimoAggiornamento: string
  linkBando: string
  dataPubblicazione: string
  scadenzaDomanda: string
  modalitaIscrizione: string
  piattaforma: string
  documentiRichiesti: string
  requisitiAccesso: string
  postiSecondariaII: string
  costi: string
  dateProve: string
  riserve: string
  accessiDiretti: string
  soprannumerari: string
  allegati: string
  note: string
  iscrizionePossibile: boolean
  fonti: string[]
  signature: string
}

type MonitorTarget = {
  key: string
  nome: string
  fonti: string[]
}

const targets: MonitorTarget[] = [
  {
    key: 'sapienza',
    nome: 'Sapienza Università di Roma',
    fonti: [
      'https://www.uniroma1.it/it/pagina/formazione-insegnanti-iniziale-e-servizio',
      'https://tlc-s.web.uniroma1.it/it/percorsi-formativi-insegnanti',
    ],
  },
  {
    key: 'roma-tre',
    nome: 'Università degli Studi Roma Tre',
    fonti: [
      'https://portalestudente.uniroma3.it/dopo-la-laurea/formazione-insegnanti/',
      'https://portalestudente.uniroma3.it/dopo-la-laurea/formazione-insegnanti/corsi-di-specializzazione-per-le-attivita-di-sostegno/',
    ],
  },
  {
    key: 'tor-vergata',
    nome: 'Università degli Studi di Roma Tor Vergata',
    fonti: ['https://formazione.insegnanti.uniroma2.it/sostegno/', 'https://teachinglearningcenter.uniroma2.it/'],
  },
  {
    key: 'foro-italico',
    nome: 'Università degli Studi di Roma “Foro Italico”',
    fonti: ['https://www.uniroma4.it/index.php/didattica/formazione-insegnanti/'],
  },
  {
    key: 'cassino',
    nome: 'Università degli Studi di Cassino e del Lazio Meridionale',
    fonti: ['https://www.unicas.it/sostegno-x-ciclo/', 'https://www.unicas.it/didattica/didattica-abilitante/'],
  },
]

const fonteMur = [
  'https://www.mur.gov.it/it/atti-e-normativa',
  'https://www.mur.gov.it/it/stampa/notizie-e-comunicati-stampa',
]

export async function monitorBandi() {
  const now = new Date()
  const nowLabel = now.toLocaleString('it-IT', { timeZone: 'Europe/Rome' })

  const results: BandoInfo[] = []
  for (const t of targets) {
    const fetched = await fetchMany(t.fonti)
    const text = fetched.join('\n\n')
    const pdfLinks = unique(
      t.fonti.flatMap((u, idx) => extractPdfLinks(fetched[idx] || '', u)).filter((u) => isOfficial(u, t.fonti)),
    )

    const isXi =
      /(\bxi\b|\b11\b)\s*ciclo/i.test(text) ||
      /2025\s*\/\s*2026/.test(text) ||
      /a\.a\.\s*2025\s*\/\s*2026/i.test(text)
    const hasXiBando = isXi && /bando/i.test(text) && /sostegno/i.test(text)

    const xiPdfLinks = pdfLinks.filter((u) => /(\bxi\b|11|2025|2026)/i.test(u))
    const statoBando: BandoStato = hasXiBando || xiPdfLinks.length > 0 ? 'pubblicato' : 'non ancora pubblicato'

    const linkBando = xiPdfLinks[0] ?? (statoBando === 'pubblicato' ? t.fonti[0] : 'non ancora pubblicato')
    const dataPubblicazione = extractDateLike(text) ?? 'non indicato nel bando'
    const scadenzaDomanda = extractScadenza(text) ?? 'non indicato nel bando'

    const iscrizionePossibile = /domanda/i.test(text) && (/iscrizion/i.test(text) || /presentazione/i.test(text))

    const info: Omit<BandoInfo, 'signature'> = {
      key: t.key,
      nomeAteneo: t.nome,
      statoBando,
      ultimoAggiornamento: nowLabel,
      linkBando,
      dataPubblicazione: statoBando === 'non ancora pubblicato' ? 'non ancora pubblicato' : dataPubblicazione,
      scadenzaDomanda: statoBando === 'non ancora pubblicato' ? 'non ancora pubblicato' : scadenzaDomanda,
      modalitaIscrizione: statoBando === 'non ancora pubblicato' ? 'non ancora pubblicato' : 'non indicato nel bando',
      piattaforma: statoBando === 'non ancora pubblicato' ? 'non ancora pubblicato' : 'non indicato nel bando',
      documentiRichiesti: statoBando === 'non ancora pubblicato' ? 'non ancora pubblicato' : 'non indicato nel bando',
      requisitiAccesso: statoBando === 'non ancora pubblicato' ? 'non ancora pubblicato' : 'non indicato nel bando',
      postiSecondariaII: statoBando === 'non ancora pubblicato' ? 'non ancora pubblicato' : 'non indicato nel bando',
      costi: statoBando === 'non ancora pubblicato' ? 'non ancora pubblicato' : 'non indicato nel bando',
      dateProve: statoBando === 'non ancora pubblicato' ? 'non ancora pubblicato' : 'non indicato nel bando',
      riserve: statoBando === 'non ancora pubblicato' ? 'non ancora pubblicato' : 'non indicato nel bando',
      accessiDiretti: statoBando === 'non ancora pubblicato' ? 'non ancora pubblicato' : 'non indicato nel bando',
      soprannumerari: statoBando === 'non ancora pubblicato' ? 'non ancora pubblicato' : 'non indicato nel bando',
      allegati:
        statoBando === 'non ancora pubblicato'
          ? 'non ancora pubblicato'
          : xiPdfLinks.length
            ? xiPdfLinks.map((u) => u).join('\n')
            : 'non indicato nel bando',
      note: buildNote(t.key),
      iscrizionePossibile: statoBando === 'pubblicato' ? iscrizionePossibile : false,
      fonti: unique([...t.fonti, ...fonteMur]),
    }

    results.push({ ...info, signature: signatureOf(info) })
  }

  return { updatedAt: nowLabel, bandi: results }
}

async function fetchMany(urls: string[]) {
  const out: string[] = []
  for (const u of urls) out.push(await safeFetchText(u))
  return out
}

async function safeFetchText(url: string) {
  const controller = new AbortController()
  const t = setTimeout(() => controller.abort(), 15_000)
  try {
    const res = await fetch(url, { signal: controller.signal, headers: { 'user-agent': 'tfa-monitor/1.0' } })
    if (!res.ok) return ''
    return await res.text()
  } catch {
    return ''
  } finally {
    clearTimeout(t)
  }
}

function extractPdfLinks(html: string, baseUrl: string) {
  const links: string[] = []
  const re = /href\s*=\s*["']([^"']+?\.pdf[^"']*)["']/gi
  let m: RegExpExecArray | null
  while ((m = re.exec(html))) {
    const raw = m[1]
    try {
      links.push(new URL(raw, baseUrl).toString())
    } catch {}
  }
  return links
}

function extractDateLike(text: string) {
  const ddmmyyyy = /(\b\d{1,2}[\/.-]\d{1,2}[\/.-]\d{2,4}\b)/.exec(text)
  if (ddmmyyyy?.[1]) return ddmmyyyy[1]

  const mesi =
    '(gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|novembre|dicembre)'
  const it = new RegExp(`\\b(\\d{1,2})\\s+${mesi}\\s+(\\d{4})\\b`, 'i').exec(text)
  if (it) return `${it[1]} ${it[2]} ${it[3]}`.replace(/\s+/g, ' ')

  return null
}

function extractScadenza(text: string) {
  const idx = text.toLowerCase().indexOf('scadenza')
  if (idx === -1) return null
  const slice = text.slice(idx, idx + 400)
  return extractDateLike(slice)
}

function signatureOf(info: Omit<BandoInfo, 'signature'>) {
  const basis = [
    info.statoBando,
    info.linkBando,
    info.dataPubblicazione,
    info.scadenzaDomanda,
    info.allegati,
    info.note,
  ].join('|')
  return hashString(basis)
}

function hashString(input: string) {
  let h = 0
  for (let i = 0; i < input.length; i += 1) h = (Math.imul(31, h) + input.charCodeAt(i)) | 0
  return String(h)
}

function unique<T>(arr: T[]) {
  return Array.from(new Set(arr))
}

function isOfficial(url: string, officialBases: string[]) {
  try {
    const u = new URL(url)
    const host = u.hostname.replace(/^www\./, '')
    return officialBases.some((b) => {
      try {
        const hb = new URL(b).hostname.replace(/^www\./, '')
        return hb === host
      } catch {
        return false
      }
    })
  } catch {
    return false
  }
}

function buildNote(key: string) {
  if (key === 'sapienza')
    return 'Verificare anche eventuali comunicazioni sulla pagina ufficiale “Formazione insegnanti” e sui portali collegati.'
  if (key === 'roma-tre')
    return 'Controllare Portale dello Studente → Formazione insegnanti → Corsi di specializzazione per le attività di sostegno.'
  if (key === 'tor-vergata') return 'Controllare la pagina “Sostegno” e la sezione del Teaching and Learning Center.'
  if (key === 'foro-italico') return 'Controllare la sezione “Formazione insegnanti” (CIDiF) e le pagine del ciclo.'
  return 'Controllare le pagine ufficiali di ateneo dedicate a sostegno e didattica abilitante.'
}
