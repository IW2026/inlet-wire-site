# Roadmap

From the December 2026 audit (delivered to Eric separately). Effort is working time for an AI coding agent with Eric reviewing. Update the status column as work lands.

## Done (consolidation branch, Dec 2026)

- Spotify credentials moved out of code into `.env`; `push.sh` retired; `check:secrets`.
- `site.config.mjs`, `.env.example`, `brand/` (tokens, OFL fonts, logo masters).
- OG card generator uses bundled fonts; Ep. 25 to 28 cards re-rendered to match the set.
- `AGENTS.md` and this `docs/` set.
- `check:episodes` and CI on pull requests.
- Accessibility and meta-description fixes from the audit.

## Needs Eric (accounts)

- Rotate the Spotify client secret (old one is public in git history).
- Revoke any old GitHub personal access tokens kept in files; use GitHub Desktop or `gh auth login`.
- Finish the newsletter security review with its operator (`docs/newsletter.md`).
- Link the Mac folders so an agent can look for the unmerged Nov 2026 work (ListenOn component, Amazon/Pocket Casts links, chapters, Apple banner) and bring in the "Article Writer — Standalone Prompt Pack" and the ChatGPT handoff export.

## Next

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
