# Newsletter (read before touching)

Since Nov 2026 the newsletter signup system is operated by a separate developer workflow (ChatGPT as primary operator). Do not change its forms, endpoint or scripts without checking with Eric first. Goals for it: no subscriber data loss, no signup disruption, no recurring costs.

## How it works

Site forms → Google Apps Script web app → Google Sheet ("Inlet Wire Subscribers", brand Google account) → `scripts/sync-subscribers.py` → local `subscribers.xlsx` (never committed).

- Forms: `src/components/Footer.astro`, the homepage (`src/pages/index.astro`), and `src/components/NewsletterSignup.astro` (episode pages and Waves and Wire; sends a `source` per placement).
- Endpoint source: `scripts/newsletter-endpoint.gs` (the deployed copy lives in Apps Script and may differ).
- Full handover and security notes: Google Drive, "INLET WIRE — Newsletter Operations & Security Handover" and the confidential subscriber register (brand Drive).

## Security

- An open security item on the live Apps Script is being handled by its operator (details in the Drive handover, not here: this repo is public). Any export of subscriber data must require a secret kept in Apps Script "Script properties" and in a local `.env`, never in code.
- Guards in this repo: `.gitignore` blocks spreadsheets, CSVs, `exports/` and anything named like "subscriber"; `npm run check:secrets` fails on data/export files or any file with several personal email addresses; `npm run seo:check` fails if a data or source file (csv, xlsx, gs, py, env, zip...) would end up in the published site. All three run in CI.
- `sync-subscribers.py` writes `subscribers.xlsx` to the folder ABOVE the repo, so it can't be committed by accident.
- Never paste subscriber data into docs, issues, chats or commit messages.
