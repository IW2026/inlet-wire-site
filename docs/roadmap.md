# Roadmap

From the December 2026 audit (delivered to Eric separately). Effort is working time for an AI coding agent with Eric reviewing. Update the status column as work lands.

## Done and live (Dec 2026)

Consolidation (PR #4, merged 2026-12-11):

- Spotify credentials moved out of code into `.env`; `push.sh` retired; `check:secrets`.
- `site.config.mjs`, `.env.example`, `brand/` (tokens, OFL fonts, logo masters).
- OG card generator uses bundled fonts; Ep. 25 to 28 cards re-rendered to match the set.
- `AGENTS.md` and this `docs/` set.
- `check:episodes` and CI on pull requests.
- Accessibility and meta-description fixes from the audit.

National discoverability (PR #6, merged 2026-12-11):
- `src/lib/identity.ts` as the single source for descriptions, facts, profiles, listings.
- New homepage title and description; About "At a glance"; Media Kit press facts.
- Connected schema graph; `@id` reference check in `seo:check`.
- AI search agents allowed; portfolio pages excluded everywhere; GA4 production-only.
- Search report: discovery searches, Canada share, referring domains, AI-assistant visits.
- `/discover/` template and `check:guides` (no guides published yet).
- Subscriber-data guards (gitignore, `check:secrets`, deploy artifact check).

## Needs Eric (accounts)

- Revoke any old GitHub personal access tokens kept in files; use GitHub Desktop or `gh auth login`.
- Newsletter: the open security item on the live Apps Script. High priority. Owner: ChatGPT (from 2026-12-11).
- Paste the master description (`SHORT_DESCRIPTION` / `LONG_DESCRIPTION` in `src/lib/identity.ts`) into Spotify for Creators, Apple Podcasts Connect and other directories.
- Confirm the Facebook page, then add it to `SAME_AS`.
- Link the Mac folders so an agent can look for the unmerged Nov 2026 work (ListenOn component, Amazon/Pocket Casts links, chapters, Apple banner) and bring in the "Article Writer — Standalone Prompt Pack" and the ChatGPT handoff export.

## Growth work (owner: ChatGPT, from 2026-12-11)

Eric approves anything that gets published. Log results in `docs/mentions.md`; Discover drafts follow `docs/guides/README.md` and stay unpublished until Eric approves.

| Pri | Item | Effort | Notes |
|---|---|---|---|
| P1 | Backlinks: ask each past guest to link their episode page (note in `npm run promo`), log in `docs/mentions.md` | ongoing | Highest-value links |
| P1 | Directory listings: Podchaser, Listen Notes, Podcast Index, FeedSpot Canada list | 1 to 2 h | Eric's accounts |
| P1 | Discover guide 1 (BC indie music), then guide 2 (Canadian podcasts) | per guide | Eric writes and approves |

## Next (site and publishing, maintenance mode)

| Pri | Item | Effort | Notes |
|---|---|---|---|
| P1 | Recover or rebuild the Nov 2026 listen-links / chapters work | 1 h search; 6 to 10 h rebuild | |
| P1 | Site imports IDs from `site.config.mjs` instead of hard-coding | 2 to 3 h | Leave newsletter URLs to its operator |
| P2 | `npm run episode:new -- <spotify-url>`: fetch RSS/Apple/iHeart/durations, cover resize + WebP, OG card, frontmatter and transcript stubs | 10 to 14 h | Removes most manual lookups in `docs/publishing.md` |
| P2 | Graphics engine (`tools/graphics`): HTML/CSS templates rendered by Playwright from episode data + `promo/<slug>.yml` quotes file. Editorial carousel, swipe carousel, cover, OG card first | 16 to 20 h | Replaces the Python OG script |
| P2 | Graphics engine: story, YouTube thumbnail, named carousel formats, quote card | 10 to 14 h | |
| P2 | Gallery carousels for earlier episodes | per episode | Eric asked for these |
| P3 | Analytics step 1: Looker Studio (GA4 + Search Console) | 2 to 3 h | `docs/analytics.md` |
| P3 | Analytics step 2: API pulls + platform CSVs + private dashboard | 15 to 25 h | |
| P3 | Local graphics app (preview, crop, edit, export) | 20 to 30 h | After the engine |
| P3 | Site search (Pagefind), Lighthouse pass | 4 to 6 h | |
| P3 | Spotify playlist CLI | 6 to 10 h | Only if the account gets Premium (`docs/spotify.md`) |
| P3 | Article bodies for Chief State, Pinebarren, Spendo, The Hausplants | editorial | `npm run check:episodes` lists them |
