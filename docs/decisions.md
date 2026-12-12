# Decisions

Dated log of what is locked and why, so nobody re-litigates settled questions. Add new entries at the top. "Open" items are directionally clear but not locked; offer 2 or 3 concrete options when they come up.

## Locked

| Date | Decision | Why |
|---|---|---|
| 2026-12-11 | Technical SEO and consolidation phase closed. Site and publishing in maintenance mode; no major SEO changes without a measurable reason | Next phase is national recognition, audience growth and measurable organic growth |
| 2026-12-11 | ChatGPT owns newsletter security, directory outreach, backlinks and Discover research; Claude and coding agents own site and publishing maintenance and docs; the repo stays the shared source of truth | Eric's split of work across agents |
| 2026-12-11 | Routine, reversible maintenance can merge after CI and preview; design, editorial publication, destructive, security-sensitive and paid changes need Eric | Fewer approval steps for routine work |
| 2026-12-09 | Consolidation phase: repo is the single source of truth for code, brand and knowledge; `AGENTS.md` is the entry point for any AI agent | Portability; nothing depends on one AI platform's chat history |
| 2026-12-09 | `main` is production; all changes via branch + pull request + Netlify preview + Eric's approval; `push.sh` retired | Production safety |
| 2026-12-09 | No secrets in the repo; `.env` + `.env.example`; `check:secrets` in CI | The repo is public |
| 2026-12-09 | Brand fonts bundled in `brand/fonts` (OFL); OG cards render only with them | OG cards for Ep. 25 to 28 had silently used a fallback font |
| 2026-12 | Inlet Wire Spotify account stays without Premium for now; playlist management stays manual | Spotify 2026 Development Mode rules need Premium |
| 2026-12 (Ep. 28) | Editorial 7-slide carousel is the template for new episodes; slides 01 to 06 also appear on the episode page as "From the episode" | Approved by Eric on Camellia Grove; went live Dec 9 |
| 2026-12 (Ep. 27) | Swipe carousel spec (see `docs/social.md`) | Approved on Jimi |
| 2026-11 | Season 2 widens scope to performers, producers and behind-the-scenes creative people; episode numbering stays continuous | S2E1 Jordan Stanley = Ep. 26 |
| 2026-11 | Newsletter system operated by a separate workflow (ChatGPT primary) | Eric's choice; see `docs/newsletter.md` |
| 2026-10 | No GoPod or other paid SEO service; SEO work done in this codebase | Site already had the essentials |
| 2026-10 | AI-assisted metadata only through `npm run prep`, human-approved, never writes to `src/content` | Editorial trust |
| 2026-07 | No artist hub pages yet (see `docs/SEO.md` section 4) | Thin pages; revisit when artists recur |
| 2026-04-21 | Monochrome palette; Montserrat Black + Inter; logo variants | Brand identity |
| 2026-04-21 | Sign-off "Let's get into it" ("Let's wire in" retired) | |
| 2026-04-21 | Tagline "Your direct line to BC artists" | |
| 2026-04-21 | Each episode page has a 400 to 600 word article built from the transcript | Search, accessibility, evergreen |
| 2026-04-21 | Astro on Netlify, no CMS, no WordPress | Owned, simple, fast |
| 2026-04-21 | Media kit: brand statement, percentage audience data, asset pack, contact; no rate card, no raw metrics yet | Honest about early numbers |
| standing | Transcripts are kept mainly for accessibility | Eric's priority |
| standing | Every episode page has the "Find [Artist] on" links row | |
| standing | "artist", never "musician"; no em dashes; no promo voice | `docs/voice.md` |

## Open

- Cadence: Monday only, or Monday + Thursday (backlog / older interviews).
- Trailer / "Episode 0: What is Inlet Wire".
- Non-BC extension name: "Outside the Inlet" or "Beyond the Inlet".
- Field Sessions format and cadence (audio, video or both); page is a "coming soon" placeholder.
- Logo system specs (clear space, minimum sizes, lockups).
- Standard Instagram caption templates and a locked hashtag bank.
- Sponsor deck timing; music clip licensing / YouTube monetisation approach.
- Whether to add per-artist hub pages.
- Premium on the Inlet Wire Spotify account (unlocks a playlist tool).
