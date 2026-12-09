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
if (hits.length) {
  console.error("Possible secrets found (values not shown):\n  " + hits.join("\n  "));
  console.error("\nMove them to .env (see .env.example) and rotate any that were ever pushed.");
  process.exit(1);
}
console.log(`No secrets found in ${files.length} tracked files.`);
