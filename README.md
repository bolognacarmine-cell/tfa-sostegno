# XI TFA Sostegno – Sito Informativo (Next.js 14)

Sito full-stack con Next.js (App Router), TypeScript, Tailwind (dark mode) e MongoDB per raccogliere informazioni sull’XI ciclo TFA Sostegno e gestire un form contatti con invio email.

## Requisiti
- Node.js 18+ (consigliato 20+)
- Un database MongoDB (Atlas o locale)
- Un account SMTP (per invio email: Gmail App Password o provider equivalente)

## Installazione

```bash
npm install
```

## Configurazione
1. Copia `.env.example` in `.env.local`
2. Compila le variabili:
   - `MONGODB_URI`
   - `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, `EMAIL_PASS`
   - `EMAIL_FROM`, `EMAIL_RECEIPT`

## Avvio in locale

```bash
npm run dev
```

Apri `http://localhost:3000`.

## Note
- Dark mode: toggle in header (persistenza in localStorage).
- Normativa: file statico `public/tfa-sostegno-secondaria-normativa.html` collegato dalla pagina Normativa.
- API contatti: `POST /api/contact` salva in MongoDB e invia email (notifica + conferma).
- Monitor bandi (Roma-Cassino): `POST /api/monitor-bandi` aggiorna `public/tfa-sostegno-xi-ciclo-superiori-materiali.html` e invia notifica email solo in caso di novità effettive.

## Monitoraggio bandi (automazione)
1. Avvia il server (`npm run dev`)
2. Esegui una prima chiamata di baseline (non invia notifiche):

```bash
curl -X POST http://localhost:3000/api/monitor-bandi
```

3. Pianifica chiamate periodiche (es. Windows Utilità di pianificazione) solo dopo la baseline. La notifica parte solo se il sistema rileva un cambiamento rispetto allo stato salvato su MongoDB.

## Comandi utili

```bash
npm run lint
npm run check
npm run build
```
