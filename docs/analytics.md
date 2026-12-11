# Analytics

## What's in place

- **GA4** (measurement ID in `site.config.mjs`, tag in `BaseLayout.astro`). Custom events from `src/components/ListenTracking.astro`: `listen_click` (platform), `audio_play`, `share_click`, `transcript_open`, with custom dimensions set up in GA4. Setup and reports: `docs/SEO.md` section 2.
- **Google Search Console** and **Bing Webmaster Tools** (verification tags in `BaseLayout.astro`). Sitemap: `https://inletwire.com/sitemap-index.xml`.
- **IndexNow** pings on every production deploy (`scripts/indexnow.mjs`).
- Baseline numbers: `docs/seo-baseline/2026-10-31.md`.
- Monthly Search Console routine: `npm run search-report` (see `docs/SEO.md` section 9).

## What's not connected

| Source | Has an API? | How to get the numbers |
|---|---|---|
| Spotify for Creators (plays, followers, demographics) | No public API | Monthly CSV export from the dashboard |
| Apple Podcasts Connect | No public API | Monthly CSV export |
| YouTube | Yes (YouTube Analytics API) | OAuth on the brand Google account |
| Instagram | Yes (Graph API) | Needs a Business/Creator account linked to a Facebook Page |
| Newsletter | Sheet | Row count from the subscribers sheet (operated separately) |

## Plan for one dashboard

1. **Step 1 (free, no code, about 2 hours):** a Looker Studio report on GA4 + Search Console: sessions by source, listen_click by platform and episode, top search queries, organic clicks per episode. Share privately.
2. **Step 2 (about 15 to 25 hours):** a script (`tools/analytics`) that pulls GA4 and Search Console through their APIs and reads the monthly Spotify/Apple/YouTube CSVs from a folder, writes one tidy monthly table per episode, and builds a private dashboard (static page, not deployed publicly, or a Google Sheet). This also feeds the media kit's audience percentages.

Keep credentials for any of this in `.env` or the platform's secret store, never in the repo.
