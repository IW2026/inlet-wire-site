/**
 * fetch-playlist-info.mjs
 * Fetches Spotify playlist names and descriptions for the Inlet Wire playlists page.
 *
 * Run from the site/ folder:
 *   node scripts/fetch-playlist-info.mjs
 */

import { requireEnv } from "./lib/env.mjs";
import { PLAYLISTS as IDS } from "../site.config.mjs";

// Secrets come from .env (see .env.example). Never hard-code them here.
const { SPOTIFY_CLIENT_ID: CLIENT_ID, SPOTIFY_CLIENT_SECRET: CLIENT_SECRET } =
  requireEnv("SPOTIFY_CLIENT_ID", "SPOTIFY_CLIENT_SECRET");

const PLAYLISTS = [
  { id: IDS.soundOfBC, label: "Featured playlist" },
  { id: IDS.allEpisodes, label: "All episodes playlist" },
];

const creds = Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString("base64");
const tokenRes = await fetch("https://accounts.spotify.com/api/token", {
  method: "POST",
  headers: { Authorization: `Basic ${creds}`, "Content-Type": "application/x-www-form-urlencoded" },
  body: "grant_type=client_credentials",
});
const { access_token } = await tokenRes.json();

for (const { id, label } of PLAYLISTS) {
  const res = await fetch(`https://api.spotify.com/v1/playlists/${id}?fields=name,description`, {
    headers: { Authorization: `Bearer ${access_token}` },
  });
  const data = await res.json();
  console.log(`\n── ${label} ──`);
  console.log(`Name:        ${data.name}`);
  console.log(`Description: ${data.description || "(none set)"}`);
}
