# G5POT LIVE

Media brand website for the G5POT LIVE podcast — shows, events, paid content, merch and live radio.

**Concept: THE BROADCAST** — the whole site is a live studio you tune into.
- Intro: black and white. The G appears alone at full size and stays put, then "5POT LIVE" slides out from behind it until the long G5POT LIVE lockup forms.
- Pages change like switching channels (01–07).
- Episodes like tapes on a shelf, events like tickets.
- Persistent player with a live waveform follows you everywhere.
- Mobile: bottom thumb tab bar, swipe to zap channels, haptics, safe-area player dock. Desktop: wide studio layout with top channel nav.

YouTube: [@hhthepriest](https://youtube.com/@hhthepriest) — latest episodes import automatically.

## Stack plan
- Next.js + Supabase (Postgres, auth, RLS, storage) on Vercel, Cloudflare DNS/WAF
- Payments: aggregator (Paystack / Flutterwave / IntaSend / Pesapal) for M-Pesa + card — no direct Daraja initially
- Exclusive video: Cloudflare Stream / Mux signed URLs
- Live radio: AzuraCast/Icecast VPS + moderated chat

See [docs/ROADMAP.md](docs/ROADMAP.md) and [docs/SECURITY.md](docs/SECURITY.md).

## Develop
```bash
npm install
cp .env.example .env.local   # fill Supabase keys; never commit secrets
npm run dev                  # http://localhost:3000
npm run typecheck
npm run build
```
Database: run `supabase/schema.sql` in the Supabase SQL editor (RLS included).
Deploy: Vercel + Cloudflare DNS. See docs/ROADMAP.md, docs/SECURITY.md.
