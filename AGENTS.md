# AGENTS.md

Instructions for any AI coding agent (Codex, Claude Code, Cursor, Copilot and others) and for any human developer working on Inlet Wire. Read this file first. It is the entry point; the details live in `docs/`.

## What this is

Inlet Wire is an independent interview podcast and local media brand about BC (British Columbia) artists, hosted by Eric Chan. Tagline: **"Your direct line to BC artists."** This repo is the website, inletwire.com, plus the scripts, brand files and documentation behind it. Everything here is owned by Inlet Wire.

- Stack: Astro 5 (static), Markdown/MDX content collections, `@astrojs/sitemap`. No CMS, no database, no client framework.
- Hosting: Netlify. Every push to `main` builds and deploys to production. Pull requests get a Netlify deploy preview.
- Repo: `github.com/IW2026/inlet-wire-site` (**public**).

## Current phase (from 2026-12-11)

The technical SEO and consolidation phase is complete. The focus now is national recognition, audience growth and measurable organic growth.

- The website and publishing setup are in **maintenance mode**: keep them working, publish episodes, fix bugs, update docs.
- **No major SEO changes without a measurable reason.** Point to the data first (Search Console, GA4, `npm run search:report`, a failing check). Write the reason in the PR.
- Ownership of the growth work is listed under "People and roles" and in `docs/roadmap.md`.

## Golden rules

1. **`main` is production.** Never push to `main` directly. Work on a branch, open a pull request, let CI and the Netlify preview run, and wait for Eric's approval before merging. Never force-push `main`.
2. **Know what needs approval.** See "Approvals" below: routine, reversible maintenance can ship after CI and preview; design, editorial publication, destructive, security-sensitive and paid changes need Eric first.
3. **No secrets in the repo.** The repo is public. Secrets go in `.env` (git-ignored; names listed in `.env.example`) or in Netlify/GitHub encrypted settings. Run `npm run check:secrets` before committing. If a secret was ever pushed, deleting it is not enough: it must be rotated.
4. **Do not change the visual identity.** Monochrome palette, Montserrat 900 + Inter, the logo as drawn. See `docs/brand.md`. Restyling needs Eric's explicit go-ahead.
5. **Do not rewrite editorial copy** (episode articles, titles, about text, transcripts) unless asked. When asked, follow `docs/voice.md`. Never invent facts about an artist.
6. **Preserve working systems.** Prefer small, reviewable changes. Don't rebuild what works, don't add services or paid APIs without approval.
7. **Visible copy and metadata are separate.** `seo_title` / `seo_description` change only `<title>` and meta tags. Never change a visible heading to chase SEO.

## Commands

```
npm ci                    install (Node 20+)
npm run dev               local site at http://localhost:4321
npm run build             production build into dist/
npm run seo:check         after build: titles, canonicals, JSON-LD, links, alt text
npm run check:episodes    validate every episode's files and fields
npm run check:secrets     scan tracked files for token-shaped strings
npm run check:guides      validate Discover guides (src/content/guides)
npm run check             all checks (build first)
npm run prep -- <slug>    AI-assisted SEO draft for an episode (writes to drafts/, never to src/)
npm run promo -- <slug>   promo kit for an episode (drafts/<slug>/promo/)
npm run search-report -- <folder>   Search Console CSV export to a to-do list
python3 scripts/generate-og-cards.py   1200x630 share cards (uses brand/fonts)
```

CI (`.github/workflows/ci.yml`) runs build + all checks on every pull request.

## Map

```
AGENTS.md            this file
site.config.mjs      public IDs and URLs (show IDs, feeds, playlists, GA4). No secrets.
.env.example         names of secrets scripts need
brand/               tokens.json, fonts (OFL), logo masters
docs/                everything else you need to know (index below)
scripts/             publishing, sync, SEO and check scripts (Node + a few Python/shell)
src/content/         episodes/*.md and transcripts/*.md (schema in src/content/config.ts)
src/pages/           routes; episodes/[slug].astro is the episode page
src/components/      Header, Footer, ListenTracking, NewsletterSignup, EpisodeGallery, MusicVideos, FollowCTA
src/layouts/BaseLayout.astro   head, meta, JSON-LD, GA4, fonts
src/styles/global.css          design tokens and all site CSS
src/lib/taxonomy.ts  region/genre buckets for filters and related episodes
public/              static files: images/episodes, images/og, icons, _redirects, _headers, robots.txt
```

## Docs index

| File | Read it when |
|---|---|
| `docs/architecture.md` | You need to know how the pieces connect, where IDs live, deploys, accounts |
| `docs/publishing.md` | Adding or updating an episode, transcript, gallery or upcoming shows |
| `docs/brand.md` | Touching anything visual, including graphics and OG cards |
| `docs/voice.md` | Writing or editing any copy |
| `docs/podcast-format.md` | Episode scripts, intros/outros, titles, interview questions |
| `docs/social.md` | Instagram carousels and other social graphics |
| `docs/spotify.md` | Spotify episode sync or the Sound of BC playlist |
| `docs/analytics.md` | GA4, Search Console, IndexNow, measuring anything |
| `docs/newsletter.md` | Newsletter forms (operated separately, read before touching) |
| `docs/SEO.md` | Search, structured data, the Oct 2026 SEO work, national discoverability (section 10) and routines |
| `src/lib/identity.ts` | Anything that describes the show: descriptions, facts, official links, verified listings. Edit here, not page by page |
| `docs/mentions.md` | Verified third-party listings (log) |
| `docs/guides/README.md` | Discover guides: workflow, rules, briefs. Template: `docs/templates/guide.md` |
| `docs/decisions.md` | Why things are the way they are; locked vs open decisions |
| `docs/roadmap.md` | Planned work and its order |

## Approvals

Routine, reversible maintenance (fixes, content updates Eric asked for, docs, dependency patches, checks) can go from branch to merge once CI and the preview pass. Always ask Eric first for: significant design changes, publishing editorial content (episode articles, Discover guides), destructive operations, security-sensitive changes, and anything that costs money.

## Content model in one minute

An episode is `src/content/episodes/<slug>.md`. The slug is the URL (`/episodes/<slug>/`) and must match the transcript filename `src/content/transcripts/<slug>.md`. Images follow `public/images/episodes/ep-NN-cover.{jpg,webp}`, `ep-NN-gallery-N.{jpg,webp}` and `public/images/og/ep-NN.jpg`, where `NN` is the zero-padded `episode_number`. The full field list with comments is in `src/content/config.ts`; the step-by-step is `docs/publishing.md`. Files ending in `_article.md` with `draft: true` are parked alternate drafts.

## People and roles

- **Eric Chan**: host, owner, final approver of everything that ships.
- AI agents: implementation and workflow help only. Inlet Wire's public voice is human. AI never writes as Eric without his review.
- **ChatGPT** owns: newsletter security and operation (`docs/newsletter.md`), national directory outreach, the backlink plan, and Discover editorial research. Its results come back into this repo (`docs/mentions.md`, `docs/guides/`) so every agent works from the same record.
- **Claude and other coding agents** own: website and publishing maintenance, checks, and keeping these docs current.
- Whoever finishes a task updates the matching doc (roadmap, mentions, decisions) in the same change.
