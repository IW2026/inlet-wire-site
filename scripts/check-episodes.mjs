#!/usr/bin/env node
/**
 * Inlet Wire: check every episode before it ships.
 *   npm run check:episodes            all episodes
 *   npm run check:episodes -- <slug>  one episode
 *
 * Catches the things that have slipped through before: missing platform
 * links, cover/share images not where the page expects them, transcript
 * slug mismatches, duplicate episode numbers, tracking params on links.
 * Errors exit 1 (CI fails). Warnings never block.
 *
 * Field definitions live in src/content/config.ts. The step-by-step is
 * docs/publishing.md.
 */
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import yaml from "js-yaml";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const EP_DIR = join(ROOT, "src/content/episodes");
const TR_DIR = join(ROOT, "src/content/transcripts");
const PUB = join(ROOT, "public");
const only = process.argv[2];

function frontmatter(path) {
  const src = readFileSync(path, "utf8");
  const m = src.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return { data: null, body: src };
  return { data: yaml.load(m[1], { schema: yaml.JSON_SCHEMA }) ?? {}, body: m[2] };
}
const pad = (n) => String(n).padStart(2, "0");
const pub = (p) => existsSync(join(PUB, p.replace(/^\//, "")));
const words = (s) => (s.replace(/<[^>]+>/g, " ").match(/[A-Za-z0-9’']+/g) || []).length;

const errors = [];
const warnings = [];
const numbers = new Map();
let checked = 0;

const files = readdirSync(EP_DIR).filter((f) => /\.mdx?$/.test(f));
for (const file of files) {
  const slug = file.replace(/\.mdx?$/, "");
  const { data: d, body } = frontmatter(join(EP_DIR, file));
  const E = (m) => errors.push(`${slug}: ${m}`);
  const W = (m) => warnings.push(`${slug}: ${m}`);
  if (!d) { E("no frontmatter block"); continue; }
  if (d.draft === true) continue; // parked drafts are not checked
  if (only && slug !== only) continue;
  checked++;

  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) E("filename must be lowercase-hyphenated (it becomes the URL)");
  for (const k of ["title", "artist", "episode_number", "publish_date", "description"]) if (d[k] === undefined || d[k] === "") E(`missing ${k}`);
  const n = d.episode_number;
  if (typeof n === "number") {
    if (numbers.has(n)) E(`episode_number ${n} also used by ${numbers.get(n)}`);
    numbers.set(n, slug);
  }

  // Images the page and share cards expect
  if (typeof n === "number") {
    const nn = pad(n);
    if (!pub(`/images/episodes/ep-${nn}-cover.jpg`)) E(`missing public/images/episodes/ep-${nn}-cover.jpg`);
    if (!pub(`/images/episodes/ep-${nn}-cover.webp`)) W(`missing ep-${nn}-cover.webp (page falls back to JPG)`);
    if (!d.og_image && !pub(`/images/og/ep-${nn}.jpg`)) E(`missing share card public/images/og/ep-${nn}.jpg (run scripts/generate-og-cards.py)`);
  }
  if (d.og_image && !pub(d.og_image)) E(`og_image ${d.og_image} not found in public/`);
  for (const g of d.gallery || []) {
    if (!pub(g.src)) (g.is_cta_slide ? W : E)(`gallery image ${g.src} not found${g.is_cta_slide ? " (CTA slide, hidden on the web)" : ""}`);
    else if (/\.(jpe?g|png)$/i.test(g.src) && !pub(g.src.replace(/\.(jpe?g|png)$/i, ".webp"))) W(`no WebP for ${g.src}`);
    if (!g.alt || g.alt.length < 10) E(`gallery image ${g.src} needs real alt text`);
  }

  // Transcript wiring
  const tPath = join(TR_DIR, `${slug}.md`);
  if (existsSync(tPath)) {
    const t = frontmatter(tPath).data || {};
    if (t.episode_slug !== slug) E(`transcript episode_slug is "${t.episode_slug}", expected "${slug}"`);
    if (t.draft !== true && d.has_transcript !== true) E("transcript file exists but has_transcript is not true");
  } else if (d.has_transcript === true && !/transcript/i.test(body)) {
    E("has_transcript: true but no transcript file and no inline transcript");
  }

  // Platform links (warnings: some platforms lag a few hours on publish day)
  if (!d.spotify_episode_id) W("no spotify_episode_id");
  if (!d.apple_podcast_url) W("no apple_podcast_url (run scripts/sync-apple-podcasts.mjs)");
  if (!d.anchor_audio_url) W("no anchor_audio_url (direct audio link)");
  if (!d.youtube_episode_url) W("no youtube_episode_url");
  if (!d.duration) W("no duration (copy itunes:duration from the RSS item)");
  if (d.youtube_episode_url && !/^https:\/\/www\.youtube\.com\/watch\?v=[A-Za-z0-9_-]{11}$/.test(d.youtube_episode_url))
    E("youtube_episode_url must be https://www.youtube.com/watch?v=<id> with no tracking params");
  for (const [k, v] of Object.entries(d)) {
    if (typeof v === "string" && /^https?:/.test(v) && /[?&](si|utm_[a-z]+|igsh|fbclid)=/.test(v)) E(`${k} has a tracking parameter`);
  }

  // Search and AI discoverability: what the page needs to be understood
  if (!d.city) W("no city (helps local and BC searches and the archive's region filter)");
  if (!d.seo_description) W("no seo_description (run npm run prep -- <slug> to draft one)");
  if (!Object.keys(d).some((k) => /^artist_(website|instagram|spotify|bandcamp|youtube|apple_music)$/.test(k) && d[k]))
    W("no artist links (they feed the 'Find [artist] on' row and the artist's sameAs in structured data)");

  // SEO + copy hygiene
  if (!d.tags || d.tags.length < 3) W("fewer than 3 tags (tags drive filters and related episodes)");
  if (d.seo_title && /\|\s*Inlet Wire/i.test(d.seo_title)) E('seo_title must not include "| Inlet Wire" (the layout adds it)');
  if (d.seo_description && (d.seo_description.length < 110 || d.seo_description.length > 160)) W(`seo_description is ${d.seo_description.length} chars (aim 120 to 155)`);
  for (const k of ["title", "description", "seo_title", "seo_description"]) if (typeof d[k] === "string" && d[k].includes("—")) W(`${k} has an em dash (house style avoids them)`);
  // Only our own words: article bodies quote artists, who can say whatever they like.
  if (/\bmusicians?\b/i.test(`${d.title} ${d.description} ${d.seo_description ?? ""}`)) W('uses "musician" in title/description; house style says "artist"');
  const wc = words(body.replace(/<!--[\s\S]*?-->/g, ""));
  if (wc < 50) W("article body is still pending (page shows the description only)");
  else if (wc < 250) W(`article is ${wc} words (aim 400 to 600)`);
}

for (const w of warnings) console.log(`  warn  ${w}`);
for (const e of errors) console.log(`  ERROR ${e}`);
console.log(`\nChecked ${checked} published episode(s): ${errors.length} error(s), ${warnings.length} warning(s).`);
process.exit(errors.length ? 1 : 0);
