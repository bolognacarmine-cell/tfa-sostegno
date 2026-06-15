import type { DefaultSeoProps } from 'next-seo'

const seoConfig: DefaultSeoProps = {
  titleTemplate: '%s | XI TFA Sostegno',
  defaultTitle: 'XI TFA Sostegno – Scuole Superiori',
  description: 'Tutte le info per partecipare al ciclo 2025/2026: normativa, requisiti, prove, scadenze e iscrizione.',
  openGraph: {
    type: 'website',
    locale: 'it_IT',
    siteName: 'XI TFA Sostegno',
  },
  additionalMetaTags: [
    {
      name: 'keywords',
      content: 'TFA sostegno XI ciclo, scuola superiore, requisiti, prove, scadenza 2026, iscrizione, normativa',
    },
  ],
}

export default seoConfig
