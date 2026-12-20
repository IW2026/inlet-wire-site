# Publishing an episode

The complete, repeatable steps for putting a new episode on inletwire.com. Work on a branch, open a pull request, check the Netlify preview, then merge. Field definitions: `src/content/config.ts`. Frontmatter template and SEO field patterns: `README.md`.

Time: about 45 minutes once the transcript and article are approved.

## 0. Inputs you need

- The published episode on Spotify for Creators (it feeds every platform).
- Corrected transcript (SRT/VTT/TXT/MD).
- Square cover image (usually 2000x2000 or 3000x3000).
- Optional: carousel slides for the "From the episode" gallery, the artist's music video IDs, confirmed upcoming shows.

## 1. Check the facts

- Article claims, quotes, song titles and names against the transcript, word for word.
- Anything not in the transcript (labels, studios, release dates, collaborators) against public sources. Flag disagreements to Eric, never guess.
- Spelling of the artist's name, pronouns, city.
- "artist", never "musician". No em dashes. See `docs/voice.md`.

## 2. Number and slug

- `episode_number` = highest published `episode_number` + 1. Numbering is continuous across seasons.
- Slug = lowercase hyphenated artist name (`camellia-grove`). It is the URL and the filename for both the episode and the transcript.

## 3. Episode file: `src/content/episodes/<slug>.md`

Copy the frontmatter from the latest episode and fill it in. Required: `title`, `artist`, `episode_number`, `publish_date`, `description`. Set `draft: true` while working.

Where each platform value comes from:

| Field | Source |
|---|---|
| `spotify_episode_id` | The episode's Spotify URL, last path segment |
| `anchor_audio_url`, `duration` | The RSS feed (`PODCAST.rss` in `site.config.mjs`) with `?cb=<anything>` appended (the plain URL is cached and can lag days). From the matching `<item>`, copy `<enclosure url>` verbatim and `<itunes:duration>` |
| `apple_podcast_url` | `node scripts/sync-apple-podcasts.mjs` (matches by title, only fills empty fields) |
| `youtube_episode_url` | Normalise `youtu.be/<id>?si=...` to `https://www.youtube.com/watch?v=<id>`, no tracking params |
| `iheart_episode_url` | `GET https://api.iheart.com/api/v3/podcast/podcasts/322764626/episodes?limit=5&sortBy=startDate-desc`, then `https://www.iheart.com/podcast/1333-inlet-wire-322764626/episode/<slug>-<id>/`. iHeart lags a few hours; leave it out until it appears (the page falls back to the show) |
| `artist_*` links | Research and confirm each (website, Instagram, Spotify, Bandcamp, YouTube, Apple Music, TikTok, Facebook, Patreon). Every episode page shows the "Find [Artist] on" row |
| `tags` | 3 to 5: genre, city/region, style (band, singer-songwriter, producer). They drive filters and related episodes |
| `seo_title`, `seo_description` | Patterns in `README.md`, or draft with `npm run prep -- <slug>` |
| `music_videos` | Artist's own YouTube video IDs (11 characters) + titles |
| `upcoming_shows` | Only confirmed dates. Entries hide themselves after the date |
| `related` | Optional hand-picked slugs for "More like this" |
| `demo_videos`, `demo_videos_title` | Optional. Official product demos from the guest's own YouTube channel (gear makers, studios). Copy `youtube_title`, `channel`, `upload_date` and `duration` (ISO, e.g. `PT2M33S`) from the YouTube page; with the last two set the page also gets VideoObject data. `artist_youtube` must be set too: it is the video author's `url`, and `seo:check` fails without it. See `components/DemoVideos.astro` |
| `featured_links`, `featured_links_title` | Optional. A titled list of verified official links (company site, product pages). Official pages only, no third-party sellers |

Article body below the frontmatter: no H1 (the page renders the title), 400 to 600 words, `##` subheads, curly quotes and apostrophes as characters.

## 4. Transcript: `src/content/transcripts/<slug>.md`

```yaml
---
episode_slug: <slug>
artist: "<Artist>"
title: "<Artist> — Transcript"
speakers:
  - Eric Chan
  - <Guest>
draft: false
---
```

First body line is the standard disclaimer (copy from any transcript). Set `has_transcript: true` on the episode.

## 5. Images

- Cover: `public/images/episodes/ep-NN-cover.jpg` (1000x1000, JPEG q92) and `.webp` (q90). See `scripts/refresh-covers.sh` for the exact Pillow settings.
- Share card: `python3 scripts/generate-og-cards.py` writes `public/images/og/ep-NN.jpg`. Fonts come from `brand/fonts`, so it works on any machine. It rewrites every card; commit only the new one unless others changed on purpose.
- Gallery (optional): `public/images/episodes/ep-NN-gallery-N.jpg` + `.webp`, listed under `gallery:` with full alt text (the slide's words plus a description of the photo and the photo credit). Instagram-only CTA slides get `is_cta_slide: true` and are hidden on the site.
- Images are cached for a year. Never replace a visible image in place; use a new filename.

## 6. Check

```
npm run build
npm run check          # secrets + episodes + SEO
npm run dev            # look at /episodes/<slug>/ and its transcript on a phone-sized window
```

Fix every ERROR. Read the warnings.

## 7. Ship

1. Flip `draft: false`.
2. Commit on a branch (`episode/<slug>`), push, open a pull request.
3. CI runs; open the Netlify deploy preview and check the page.
4. Eric approves, merge. Netlify deploys; IndexNow pings Bing and others automatically.
5. Search Console, URL Inspection, Request indexing for the episode URL and the transcript URL.
6. `npm run promo -- <slug>` for captions, links and the note to the artist.

## Updating an episode later

- Add `updated_date` only for a real change (new article, transcript added, facts corrected). It feeds `dateModified` and the sitemap.
- Upcoming shows: add confirmed dates only; expired ones hide themselves, remove them when convenient.
