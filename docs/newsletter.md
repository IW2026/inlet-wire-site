# Newsletter (read before touching)

Since Nov 2026 the newsletter signup system is operated by a separate developer workflow (ChatGPT as primary operator). Do not change its forms, endpoint or scripts without checking with Eric first. Goals for it: no subscriber data loss, no signup disruption, no recurring costs.

## How it works

Site forms → Google Apps Script web app → Google Sheet ("Inlet Wire Subscribers", brand Google account) → `scripts/sync-subscribers.py` → local `subscribers.xlsx` (never committed).

- Forms: `src/components/Footer.astro`, the homepage (`src/pages/index.astro`), and `src/components/NewsletterSignup.astro` (episode pages and Waves and Wire; sends a `source` per placement).
- Endpoint source: `scripts/newsletter-endpoint.gs` (the deployed copy lives in Apps Script and may differ).
- Full handover and security notes: Google Drive, "INLET WIRE — Newsletter Operations & Security Handover" and the confidential subscriber register (brand Drive).

## Security

A security review of this system is in progress with its operator (details in the Drive handover, not here: this repo is public). Subscriber data, endpoint secrets and exports must never be committed or pasted into docs.
