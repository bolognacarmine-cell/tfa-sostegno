import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import Providers from '@/components/Providers'
import '../styles/globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'XI TFA Sostegno – Scuole Superiori',
    template: '%s | XI TFA Sostegno',
  },
  description: 'Tutte le info per partecipare al ciclo 2025/2026: normativa, requisiti, prove, scadenze e iscrizione.',
  keywords: ['TFA sostegno XI ciclo', 'TFA sostegno 2026', 'scuola superiore', 'requisiti', 'prove', 'scadenze', 'iscrizione'],
  applicationName: 'XI TFA Sostegno',
  metadataBase: new URL('http://localhost:3000'),
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className="h-full">
      <body className={`${inter.className} min-h-full flex flex-col`}>
        <Providers>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
