#!/usr/bin/env node
/**
 * Inlet Wire: fail if anything that looks like a secret is about to be committed.
 *   npm run check:secrets
 *
 * Scans tracked files (git ls-files) for common token shapes and for
 * hard-coded assignments like CLIENT_SECRET = "...". Runs in CI on every
 * pull request. The repo is PUBLIC: anything committed is visible to everyone,
 * and deleting it later does not remove it from git history.
 */
import { execSync } from "node:child_process";
import { readFileSync, statSync } from "node:fs";

const PATTERNS = [
  [/ghp_[A-Za-z0-9]{30,}/, "GitHub personal access token"],
  [/github_pat_[A-Za-z0-9_]{40,}/, "GitHub fine-grained token"],
  [/gh[ousr]_[A-Za-z0-9]{30,}/, "GitHub token"],
  [/AIza[0-9A-Za-z_-]{35}/, "Google API key"],
  [/sk-ant-[A-Za-z0-9_-]{20,}/, "Anthropic API key"],
  [/sk-[A-Za-z0-9]{32,}/, "OpenAI-style API key"],
  [/xox[abpr]-[A-Za-z0-9-]{10,}/, "Slack token"],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, "private key"],
  [/(CLIENT_SECRET|API_KEY|ACCESS_TOKEN|REFRESH_TOKEN|PASSWORD)\s*[:=]\s*["'][^"'\s]{12,}["']/i, "hard-coded secret assignment"],
];
const SKIP = [/^package-lock\.json$/, /\.(png|jpe?g|webp|gif|svg|ico|woff2?|ttf|otf|pdf|mp3|m4a|zip)$/i, /^\.env\.example$/];

const files = execSync("git ls-files", { encoding: "utf8" }).split("\n").filter(Boolean);
const hits = [];
for (const f of files) {
  if (SKIP.some((r) => r.test(f))) continue;
  let text;
  try {
    if (statSync(f).size > 2_000_000) continue;
    text = readFileSync(f, "utf8");
  } catch { continue; }
  text.split("\n").forEach((line, i) => {
    for (const [re, label] of PATTERNS) if (re.test(line)) hits.push(`${f}:${i + 1}  ${label}`);
  });
}
// Personal data: subscriber lists, exports, spreadsheets. The repo is public.
const DATA_FILE = /(\.(xlsx|xls|csv|tsv)$|subscriber)/i;
const ALLOWED_EMAILS = /@(inletwire\.com|example\.com|anthropic\.com|forgettheg\.com|users\.noreply\.github\.com)$|^inletwire@gmail\.com$|@\dx\./i;
for (const f of files) {
  if (DATA_FILE.test(f) && !/^(src|scripts|docs)\/.*\.(astro|mjs|md|ts|gs|py)$/.test(f)) hits.push(`${f}  data/export file (subscriber lists and exports must never be committed)`);
  if (SKIP.some((r) => r.test(f))) continue;
  let text; try { text = readFileSync(f, "utf8"); } catch { continue; }
  const emails = new Set((text.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-z]{2,}/g) || []).filter((e) => !ALLOWED_EMAILS.test(e)));
  if (emails.size >= 3) hits.push(`${f}  contains ${emails.size} personal-looking email addresses (possible subscriber data)`);
}

if (hits.length) {
  console.error("Possible secrets found (values not shown):\n  " + hits.join("\n  "));
  console.error("\nSecrets: move to .env (see .env.example) and rotate any that were ever pushed.\nPersonal data or exports: remove from git; if already pushed, it is public and needs cleaning from history.");
  process.exit(1);
}
console.log(`No secrets found in ${files.length} tracked files.`);
