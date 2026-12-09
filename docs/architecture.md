# Architecture

How Inlet Wire's systems fit together. Last reviewed 2026-12-09.

## Overview

```
 Recording + edit (Eric, outside this repo)
        │
        ▼
 Spotify for Creators (Anchor) ──RSS──► Spotify, Apple Podcasts, iHeart, Amazon, Pocket Casts, YouTube
        │                                   │ (per-episode URLs copied into frontmatter)
        ▼                                   ▼
 src/content/episodes/<slug>.md  ◄── scripts: sync-apple-podcasts, sync-spotify, covers, OG cards
 src/content/transcripts/<slug>.md
        │
        ▼
 GitHub IW2026/inlet-wire-site ── pull request ──► GitHub Actions CI (build + checks)
        │                                     └──► Netlify deploy preview
        │ merge to main
        ▼
 Netlify production build: `npm run build && node scripts/indexnow.mjs`
        │
        ▼
 inletwire.com (static) ──► GA4 events, Search Console, IndexNow (Bing, Yandex...)
        │
        └── newsletter forms ──► Google Apps Script ──► Google Sheet ──► local subscribers.xlsx
```

## Hosting and domains

| Thing | Where | Notes |
|---|---|---|
| Source | GitHub `IW2026/inlet-wire-site` (public) | Account registered to the brand inbox. |
| Build + hosting | Netlify | `netlify.toml`: Node 20, `npm run build && node scripts/indexnow.mjs`, publish `dist`. IndexNow only fires when `CONTEXT=production`. |
| Domain | `inletwire.com` (apex canonical) | `www` 301s to apex (`public/_redirects`). |
| Email | `contact@inletwire.com` public address, forwarded to the brand inbox (Cloudflare Email Routing); outbound via Brevo SMTP | Use only `contact@inletwire.com` on public surfaces. |
| Podcast host | Spotify for Creators (Anchor) | Feed in `site.config.mjs` (`PODCAST.rss`). |

Settings that live only in dashboards (record changes here, never values of secrets): Netlify site settings and environment variables, DNS, Cloudflare Email Routing, GA4 property and custom dimensions, Search Console and Bing Webmaster verification.

## Build and pages

- Astro 5 static output. Content collections `episodes` and `transcripts`, schema in `src/content/config.ts` (the schema is the field reference; read its comments).
- Routes: `/`, `/episodes/`, `/episodes/<slug>/`, `/episodes/<slug>/transcript/`, `/about/`, `/contact/`, `/playlists/`, `/media-kit/`, `/submit/`, `/waves-and-wire/`, `/disclaimer/`, `/llms.txt`, `/404`. Unlisted: `/portfolio/`, `/eric_portfolio/` (noindex, excluded from sitemap, blocked in robots.txt for most bots).
- Episode page (`src/pages/episodes/[slug].astro`): hero, player, listen-on links, article, artist links, music videos (`MusicVideos.astro`), "From the episode" gallery (`EpisodeGallery.astro`), upcoming shows (auto-hide after the date), transcript link, related episodes ("More like this", scored by `src/lib/taxonomy.ts`), newsletter form, JSON-LD.
- `src/layouts/BaseLayout.astro`: all head tags, canonical, OG/Twitter, JSON-LD for Organization/WebSite, GA4 tag, Search Console and Bing verification, Google Fonts.
- Caching (`public/_headers`): images, PNG/JPG/WebP/SVG are cached for a year as immutable. **If you replace an image in place, browsers may keep the old one.** For visible images, use a new filename. OG cards are only read by social platforms, which re-fetch on demand.

## Where IDs live

Public IDs are collected in `site.config.mjs` for scripts. The site itself still has its own copies, so a change (new feed, new show) must be made in both places:

| Value | Also hard-coded in |
|---|---|
| Anchor RSS feed | `public/_redirects`, `BaseLayout.astro`, `Footer.astro`, `index.astro`, `episodes/[slug].astro`, `llms.txt.ts`, every episode's `anchor_audio_url` |
| Spotify show ID | `BaseLayout.astro`, `Footer.astro`, `FollowCTA.astro`, `index.astro`, `llms.txt.ts` |
| Apple show ID | `Footer.astro`, `FollowCTA.astro`, `index.astro`, `episodes/[slug].astro`, `llms.txt.ts`, every episode's `apple_podcast_url` |
| iHeart podcast ID | `episodes/[slug].astro`, `llms.txt.ts` |
| Playlist IDs | `playlists.astro`, `portfolio.astro`, `eric_portfolio.astro`, episode `featured_playlist_id` |
| GA4 measurement ID | `BaseLayout.astro` (2x) |
| Newsletter Apps Script URL | `Footer.astro`, `index.astro`, `NewsletterSignup.astro`, `scripts/sync-subscribers.py` (see `docs/newsletter.md`) |

Moving the site's copies to import from `site.config.mjs` is on the roadmap.

## Secrets

The repo is public. No secret may be committed. Secrets are read from `.env` (git-ignored) by `scripts/lib/env.mjs`; `.env.example` lists the names. `npm run check:secrets` runs in CI.

| Secret | Used by | Stored |
|---|---|---|
| `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET` | `sync-spotify.mjs`, `fetch-playlist-info.mjs` | Local `.env` only |
| `ANTHROPIC_API_KEY` (optional) | `prepare-episode.mjs` | Local `.env` only |

Not secrets (public by design): GA4 ID, IndexNow key (served at `/<key>.txt`), Search Console/Bing verification tags, show and playlist IDs.

GitHub access: use GitHub Desktop, `gh auth login` (keychain) or the Claude/Codex GitHub integrations. Do not store personal access tokens in files or in the remote URL.

## Scripts

| Script | What it does | Needs |
|---|---|---|
| `scripts/prepare-episode.mjs` (`npm run prep`) | AI-assisted SEO metadata draft, grounded against the transcript, into `drafts/` | optional API key |
| `scripts/promo-pack.mjs` (`npm run promo`) | captions, links, embed, images for one episode into `drafts/` | none |
| `scripts/seo-check.mjs` (`npm run seo:check`) | post-build SEO lint | a build |
| `scripts/check-episodes.mjs` (`npm run check:episodes`) | every episode's files, slugs, images, fields | none |
| `scripts/check-secrets.mjs` (`npm run check:secrets`) | token scan of tracked files | git |
| `scripts/search-report.mjs` | Search Console CSV export to to-do list | an export |
| `scripts/sync-apple-podcasts.mjs` | fills `apple_podcast_url` from the iTunes lookup API | network |
| `scripts/sync-spotify.mjs` | fills `spotify_episode_id` from the Spotify API | Spotify secrets (see `docs/spotify.md`) |
| `scripts/fetch-playlist-info.mjs` | prints playlist names/descriptions | Spotify secrets |
| `scripts/generate-og-cards.py` | 1200x630 share cards to `public/images/og/` | Pillow, numpy |
| `scripts/refresh-covers.sh`, `download-episode-covers.mjs`, `make-gallery-webp.sh` | cover and gallery image prep | Pillow / cwebp |
| `scripts/indexnow.mjs` | pings IndexNow after production deploys | runs on Netlify |
| `scripts/newsletter-endpoint.gs`, `sync-subscribers.py` | newsletter backend source and local sync | see `docs/newsletter.md` |

## Local copies (Eric's Mac)

The canonical working copy is `~/Documents/GitHub/inlet-wire-site` (GitHub Desktop). An older copy exists at `~/Documents/Claude/Projects/Inlet Wire/site`; treat it as an archive and do not build or deploy from it. Brand source files and the original ChatGPT handoff export also live in `~/Documents/Claude/Projects/Inlet Wire/`.
