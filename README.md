# CartoTV — Next.js Scaffold

Live world TV, navigated by spinning a 3D globe (Radio Garden-style), built
for SEO and scale.

## Getting started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`. The scaffold ships with sample channel data
(`data/sample-channels.json`) so the globe, country pages, and channel pages
all work immediately — no live streams wired in yet.

## Architecture

- `app/page.tsx` — server-rendered shell + the interactive globe. The globe
  itself is client-only (WebGL can't SSR), but the country/channel index
  beneath it is server-rendered so crawlers always see real content.
- `app/country/[slug]` and `app/channel/[slug]` — SSG/ISR pages, the actual
  SEO surface. Each revalidates hourly (`revalidate = 3600`).
- `app/sitemap.ts` — regenerates from your live channel catalog automatically.
- `components/Globe.tsx` — `react-globe.gl`, dynamically imported with no SSR.
- `components/TransmissionLog.tsx` — the slide-up panel shown when a country
  is selected on the globe.
- `components/Player.tsx` — `hls.js` client player with native HLS fallback
  for Safari/iOS.
- `lib/m3u.ts` — parses M3U playlists server-side (build/revalidate time),
  replacing whatever client-side parsing your current React app does.
- `lib/channels.ts` — the single data-access layer every page calls through.
  Swap `PLAYLIST_SOURCES` from sample data to your real playlist URLs here.

## Migrating your existing React app

1. Port any presentational components (channel cards, filters, etc.)
   into `components/` mostly unchanged — JSX and CSS carry over directly.
2. Anything that touches the DOM, `window`, or browser-only libraries
   (`react-globe.gl`, `hls.js`) needs a `'use client'` directive at the top
   of the file.
3. Move data fetching out of `useEffect`/client fetches and into the
   `async` server components in `app/**/page.tsx`, via `lib/channels.ts`.
   This is the change that actually improves your SEO — metadata and
   content are in the initial HTML response instead of injected after a
   client-side fetch.
4. Once `PLAYLIST_SOURCES` in `lib/channels.ts` points to your real m3u
   feeds, remove `data/sample-channels.json` or keep it as a fallback.

## Before going live: a licensing note

Public IPTV aggregator playlists often include channels rebroadcast without
the rights holder's authorization. That's a legal exposure question
(takedowns, ISP blocking, payment processor risk) worth resolving per-source
before you point `PLAYLIST_SOURCES` at a full aggregator catalog — channels
from official free-to-air apps (e.g. broadcaster-run streams, Pluto TV,
Samsung TV Plus) are generally on firmer ground than scraped cable feeds.
This is a business decision, not a technical one, but it's worth deciding
deliberately rather than by default.

## Scaling notes

- Cache the channel catalog at the edge (Vercel Edge Config, KV, or a
  periodically-regenerated static JSON) rather than re-parsing playlists on
  every request — `lib/channels.ts` is the place to wire that in.
- Don't proxy video bytes through your own server. If a stream needs a CORS
  workaround, proxy only the manifest; let the client pull segments directly
  from the source CDN.
- `generateStaticParams` in the country/channel pages pre-builds pages for
  every known channel at build time; ISR (`revalidate`) keeps them fresh
  without a full rebuild.
