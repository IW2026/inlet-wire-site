/**
 * Tiny .env loader, no dependencies. Values already in process.env win,
 * so Netlify / GitHub Actions settings override the local file.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");

export function loadEnv(file = resolve(ROOT, ".env")) {
  if (!existsSync(file)) return;
  for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (!m) continue;
    let v = m[2];
    if (/^(['"]).*\1$/.test(v)) v = v.slice(1, -1);
    if (process.env[m[1]] === undefined) process.env[m[1]] = v;
  }
}

/** Return the named env vars, or exit with a clear message listing what is missing. */
export function requireEnv(...names) {
  loadEnv();
  const missing = names.filter((n) => !process.env[n]);
  if (missing.length) {
    console.error(
      `Missing ${missing.join(", ")}.\n` +
        `Add ${missing.length > 1 ? "them" : "it"} to .env in the repo root (see .env.example). ` +
        `Never commit .env.`
    );
    process.exit(1);
  }
  return Object.fromEntries(names.map((n) => [n, process.env[n]]));
}
