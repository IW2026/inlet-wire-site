#!/usr/bin/env node
/**
 * Inlet Wire: check Discover guides (src/content/guides/*.md).
 *   npm run check:guides
 *
 * Errors block CI. Unpublished drafts are checked too, but only for things
 * that would break the build (bad episode slugs, bad URLs).
 */
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import yaml from "js-yaml";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const G_DIR = join(ROOT, "src/content/guides");
const EP_DIR = join(ROOT, "src/content/episodes");

const fm = (p) => {
  const m = readFileSync(p, "utf8").match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  return m ? { d: yaml.load(m[1], { schema: yaml.JSON_SCHEMA }) ?? {}, body: m[2] } : { d: null, body: "" };
};
const published = new Set(
  readdirSync(EP_DIR).filter((f) => f.endsWith(".md")).filter((f) => fm(join(EP_DIR, f)).d?.draft !== true).map((f) => f.replace(/\.md$/, ""))
);

const errors = [], warnings = [];
const files = existsSync(G_DIR) ? readdirSync(G_DIR).filter((f) => /\.mdx?$/.test(f) && !f.startsWith("_")) : [];
let live = 0;
for (const f of files) {
  const slug = f.replace(/\.mdx?$/, "");
  const { d, body } = fm(join(G_DIR, f));
  const E = (m) => errors.push(`${slug}: ${m}`), W = (m) => warnings.push(`${slug}: ${m}`);
  if (!d) { E("no frontmatter"); continue; }
  const isLive = d.draft === false && d.editor_approved === true;
  if (isLive) live++;
  for (const s of d.featured_episodes ?? []) if (!published.has(s)) E(`featured episode "${s}" is not a published episode`);
  for (const s of d.sources ?? []) if (!/^https?:\/\//.test(s.url ?? "")) E(`source "${s.title}" has no valid URL`);
  if (!isLive) continue;
  for (const k of ["title", "dek", "publish_date"]) if (!d[k]) E(`missing ${k}`);
  const desc = d.seo_description ?? d.dek ?? "";
  if (desc.length < 110 || desc.length > 160) W(`meta description is ${desc.length} chars (aim 120 to 155)`);
  if ((d.featured_episodes ?? []).length < 3) W("fewer than 3 featured episodes; a guide should draw on the archive");
  const words = (body.match(/[A-Za-z0-9’']+/g) || []).length;
  if (words < 600) W(`body is ${words} words; a guide worth publishing is usually 800+`);
  if (/\bmusicians?\b/i.test(`${d.title} ${d.dek} ${body}`)) W('uses "musician"; house style says "artist" (fine inside a direct quote)');
  if (/—/.test(`${d.title} ${d.dek} ${body}`)) W("has an em dash (house style avoids them)");
  if (/\b(TODO|TK|lorem ipsum|placeholder)\b/i.test(body)) E("contains placeholder text");
}
for (const w of warnings) console.log(`  warn  ${w}`);
for (const e of errors) console.log(`  ERROR ${e}`);
console.log(`\nChecked ${files.length} guide(s), ${live} live: ${errors.length} error(s), ${warnings.length} warning(s).`);
process.exit(errors.length ? 1 : 0);
