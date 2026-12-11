# Discover guides: workflow

The `/discover/` section is built and ready, but it publishes nothing until a guide is approved. These briefs are working notes for the three priority guides. They are not published and are not in `src/content`.

## Who does what

1. **Research and strategy (Eric with ChatGPT):** third-party references, other podcasts and outlets, angle.
2. **Assembly (any agent):** pull quotes word for word from `src/content/transcripts/`, list episodes, check every fact against a source. Save as `src/content/guides/<slug>.md` with `draft: true` and `editor_approved: false`.
3. **Writing (Eric):** rewrite in his voice. Voice rules: `docs/voice.md`.
4. **Approval (Eric):** set `editor_approved: true` and `draft: false` on a branch. CI runs `check:guides`; review on the Netlify preview; merge when happy.

No agent sets `editor_approved: true`. Ever.

## Rules that keep these from becoming thin SEO pages

- Each guide must be worth reading for someone who never searched anything.
- Built on our own material first: interviews, transcripts, playlists, first-hand scene knowledge.
- Recommend others where they are genuinely good. Link them.
- Every quote verbatim and linked to its episode; every outside fact in `sources`.
- No city-by-city or keyword-variant pages. One strong guide beats ten thin ones.
- "artist", not "musician" (except inside quotes). No em dashes.
