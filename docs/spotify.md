# Spotify

Three separate things, often confused.

## 1. The show

Inlet Wire's podcast is hosted on Spotify for Creators (formerly Anchor). The RSS feed from there feeds every other platform. Show ID and feed: `site.config.mjs`.

Spotify for Creators also accepts uploaded SRT/VTT transcripts per episode and has the only per-episode Spotify stats (export them monthly, see `docs/analytics.md`).

## 2. Read-only API scripts (episode IDs, playlist names)

- `scripts/sync-spotify.mjs` writes `spotify_episode_id` into episodes that don't have one.
- `scripts/fetch-playlist-info.mjs` prints playlist names and descriptions.
- They use the Spotify Web API "client credentials" flow with the Inlet Wire Spotify app. Credentials come from `.env` (`SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET`), never from the code.

**History:** until Dec 2026 the credentials were hard-coded in both scripts in this public repo. The secret was rotated on 2026-12-11 (the old value in git history no longer works). The app, "Inlet Wire Tools", is currently blocked from the Web API because the account has no Premium.

**Platform limits:** since Feb 11, 2026 (existing apps from Mar 9, 2026) Spotify's Development Mode needs the app owner to have Spotify Premium, allows up to five authorised users and a reduced set of endpoints. The Inlet Wire Spotify account does **not** have Premium (Dec 2026), so these scripts may stop working. They are a convenience only: `spotify_episode_id` can always be copied from the episode URL by hand.

## 3. The Sound of BC playlist

- "INLET WIRE : The Sound of BC", playlist ID in `site.config.mjs` (`PLAYLISTS.soundOfBC`), owned by the Inlet Wire Spotify account (separate from Eric's personal account). Featured on `/playlists/` and as `featured_playlist_id` on episodes.
- There is **no code** for managing it. Tracks have been added by hand or by an AI agent driving a signed-in browser.

### How to add tracks (current method)

1. Sign in to open.spotify.com with the Inlet Wire account.
2. For each "Artist - Title": search, confirm it is the right artist (BC artist, not a namesake) and the right version (original single, not a remix/live/sped-up unless asked).
3. Check the playlist doesn't already have it.
4. Add to the playlist. Keep a short note of what went in.

### Why there's no script yet

Adding to an existing playlist needs a user-authorised Web API app (`POST /playlists/{id}/items`, scopes `playlist-modify-public`/`private`). Under the 2026 Development Mode rules that requires Premium on the app owner's account, and some developers report 403 errors on playlist writes even then. Options, in order:

1. **Keep it manual** (a few minutes per batch). Zero cost.
2. **Premium on the Inlet Wire account**, then a small CLI (`tools/spotify`, PKCE login, refresh token in `.env`): `add "Artist - Title"`, duplicate and version checks, `list`, `export` (backup to CSV). About 6 to 10 hours.
3. **Browser automation** (Playwright with a saved, signed-in profile on Eric's Mac) doing the same steps as a person. No Premium needed, but it breaks when Spotify changes its web page and may conflict with Spotify's terms. Not recommended as a primary method.

Whatever happens, back up the playlist track list periodically (a CSV export tool or a manual copy) so the curation itself is never lost.
