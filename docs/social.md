# Social and graphics

Instagram is the main social platform. Every interview should feed several pieces of content. Owned channels first (podcast, website, YouTube, newsletter). Organic only.

## Principles

- Make it obvious it's an Inlet Wire podcast post; keep the brand visible.
- Hooks strong enough that non-fans click, never generic "new episode out now!".
- Quotes verbatim from the transcript, labels describe the moment and never interpret.
- Brand rules from `docs/brand.md`. No em dashes in any copy.
- Hashtags: few and targeted (#InletWire, #BCMusic, #VancouverMusic, plus genre/city). The promo kit (`npm run promo`) builds them from episode tags.

Platforms: Instagram `@inletwire`, Spotify show, Apple Podcasts, YouTube, website. URLs in `site.config.mjs`.

## Carousel formats

When a carousel is requested without a format, offer these first:

- **Carousel A**, **Carousel B** (earlier Canva templates, "Inside the episode with INLET WIRE")
- **Artist Intro Carousel**
- **3 Things Carousel**
- **Swipe carousel** (default when "swipe" or "swipeable" is asked for)
- **Editorial carousel** (the newest episode template, Ep. 28 onward)

The older Canva carousels used coloured accent words; that predates the monochrome lock. New work follows the two specs below.

### Editorial carousel (template for new episodes, approved Ep. 28 Camellia Grove, Dec 2026)

7 slides, 1080x1350, modelled on the episode cover.

- Ground cream `#E8E6E0` with a soft waveform running across slides; text charcoal `#2B2B2B`.
- Libre Caslon Condensed for all serif type (artist name in caps), Inter for labels, Montserrat 800 for INLETWIRE.COM.
- 01 Cover: logo, artist name, square photo, italic "EP. NN Title", INLETWIRE.COM, swipe hint.
- 02 Feature photo + headline.
- 03 Type only. No radio dials or other illustrated motifs (they read as AI-made).
- 04 and 05 Music video stills on grounds sampled from the video; song titles in italics in body text.
- 06 Verbatim pull quote, name in small caps, no dash.
- 07 Closing: tall photo, a search bar reading "Inlet Wire" + "Wherever you get your podcasts", handles. Instagram only.
- Photo and video credits on every slide. Light headroom on crops.
- Slides 01 to 06 also go on the episode page as the "From the episode" gallery (`gallery:` in frontmatter, see `docs/publishing.md`). Slide 07 is `is_cta_slide` or left out.

### Swipe carousel (approved Ep. 27 Jimi, also Ep. 26 Jordan Stanley)

6 slides cut from one 6480x1350 strip so photos and a thin line carry across as you swipe.

- Monochrome: ink `#0A0A0A`, cream `#F5F1EC`, muted `#A8A49F` on dark / `#5A5A5A` on cream. Montserrat 900 headlines and quotes, Inter 500/600 labels (22px, tracking .18em, uppercase).
- 01 Cover (ink): cream logo top left (~120px tall), photo 1 with the face fully inside slide 1 and an object carrying into slide 2, huge ARTIST NAME (~230px) bottom left, meta "Ep. NN / *Episode title*", "FULL EPISODE ON INLETWIRE.COM" + "Swipe →".
- 02 Quote 1 (ink) beside the photo carry-over.
- 03 Quote 2 (cream slide), largest type, no photo: a rhythm break.
- 04 Quote 3 (ink), photo 2 edge pokes in from the right.
- 05 Quote 4 (ink), photo 2 with the face fully inside, quote in an ink panel below.
- 06 CTA (ink): "Ep. NN / Artist", "LISTEN / NOW ON / [INLETWIRE.COM]" highlighted, logo lockup bottom left with "YOUR DIRECT LINE TO BC ARTISTS" in Montserrat 800 justified to the wordmark width.
- The wire: one 6px line at y=1170 across slides 1 to 5, stopping at the end of slide 5, never near the logo. Page numbers "0N / 06" under it on 2 to 5.
- Quotes: hand-set line breaks, no orphans, key phrase in solid highlight blocks (one per row, hanging left .16em), small kicker label above each quote. About 80 to 84px on ink, 112px on cream. 80px side margins.
- Photos: never cut a face at a seam; sensible headroom; no crops ending on legs; use each photo differently (wide, close, detail). With 3 to 5 photos, each extra photo gets its own slide; the cream slide stays photo-free.
- Build: one HTML page rendered with Playwright/Chrome at 6480x1350, sliced into six JPGs (q95), named `InletWire_EpNN_<Artist>_B_01.jpg` to `_06.jpg`. Check every slice before posting; post in order.

## Other formats

| Format | Size | Status |
|---|---|---|
| Episode cover | 3000x3000 master, 1000x1000 web | Designed per episode (Canva / Claude Design) |
| Share card (OG) | 1200x630 | Automated: `scripts/generate-og-cards.py` |
| Story | 1080x1920 | Canva |
| YouTube thumbnail | 1280x720 | Canva |
| Promo kit (captions, links, square image, artist note) | | Automated: `npm run promo -- <slug>` |

A template-driven graphics tool (all formats above from episode data + a quotes file) is on the roadmap, see `docs/roadmap.md`.

## Where existing designs live

- Canva (brand account): about 20 Inlet Wire designs (episode carousels for Hillsboro, The Zummers, The Abramson Singers, Summer's Brother, The Shindigs, King Bob; stories; "Inside the episode" templates; YouTube banner).
- Claude Design canvases: Ep. 26 Jordan Stanley and Ep. 27 Jimi swipe carousels, Ep. 28 editorial carousel.
- Logo and brand files: `brand/` in this repo.
