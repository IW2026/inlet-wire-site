# Brand

Locked rules for how Inlet Wire looks. Tokens and files: `brand/tokens.json`, `brand/fonts/`, `brand/logo/`. Do not change any of this without Eric's explicit approval.

## Identity

- Name: **Inlet Wire** (wordmark set in caps: INLET WIRE).
- Tagline: **"Your direct line to BC artists."** (lowercase in running text: "your direct line to BC artists").
- Position: a human-led local media brand about BC artists. Direct, local, human, evergreen. Editorial, not corporate, not glossy.

## Colour (locked 2026-04-21)

Strictly monochrome for brand chrome. No accent colours, no gradients, no colour overlays on artist photos.

| Token | Hex | Use |
|---|---|---|
| ink | `#0A0A0A` | text, dark backgrounds, logo on light |
| paper | `#FFFFFF` | main background |
| cream | `#F5F1EC` | soft background, logo on dark |
| muted | `#5A5A5A` | secondary text on light |
| muted on ink | `#A8A49F` | secondary text on dark (social graphics) |
| rule | `#E8E8E8` | dividers |

Emphasis comes from type weight, scale, spacing and negative space, not colour. Artist photography carries the colour.

**Contrast:** small text must reach WCAG AA 4.5:1. On ink, grey text needs to be about `#8A8A8A` or lighter; on paper, `#767676` or darker.

**Format exception:** the editorial carousel (see `docs/social.md`) uses a warm ground `#E8E6E0` and charcoal `#2B2B2B`, approved for that format on Ep. 28 (Dec 2026). Older Canva carousels with coloured accent words predate the monochrome lock; do not copy them.

## Type

- Display / headlines: **Montserrat Black (900)**. The wordmark itself is Montserrat Black.
- Body, captions, metadata, UI: **Inter** 400 / 500 / 600 / 700.
- Small text (14px and below) is always Inter, never Montserrat Black.
- Two families only. Exception: the editorial carousel uses Libre Caslon Condensed for its serif type.
- Website loads both from Google Fonts. Graphics and scripts load the bundled TTFs in `brand/fonts/` (SIL OFL).

## Logo

Horizontal lockup: three thin waveform peaks (tall centre, two smaller sides) on a baseline, above the solid "INLET WIRE" wordmark.

- Approved variants: ink on paper/cream, paper on ink, cream on ink.
- No coloured fills, no gradients, no change to line weights, no outlines, no effects.
- Give the thin peaks clear space; never place on a busy part of a photo.
- Sub-brand: **Waves and Wire** (video sessions) uses a bezier wave mark under the Inlet Wire brand.

## Website look

Professional, editorial, uncluttered. No rounded "cards", no hover colour changes, no badges. Rules and spacing instead of boxes. Design tokens live in `src/styles/global.css` (`:root`) and mirror `brand/tokens.json`.

## Standard sizes

| Output | Size |
|---|---|
| Instagram carousel slide | 1080x1350 |
| Instagram story | 1080x1920 |
| Episode cover (master / web) | 3000x3000 / 1000x1000 |
| Share card (OG) | 1200x630 |
| YouTube thumbnail | 1280x720 |
