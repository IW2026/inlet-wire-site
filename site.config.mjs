/**
 * Inlet Wire: public IDs and URLs in one place.
 *
 * Everything here is PUBLIC (show IDs, feed URLs, playlist IDs). Never put a
 * secret, password, token or API key in this file. Secrets go in `.env`
 * (git-ignored), see `.env.example`.
 *
 * Scripts in /scripts and /tools import from here. A few Astro pages and
 * components still hold their own copies of some of these values (listed in
 * docs/architecture.md, "Where IDs live"). Change both until they are moved.
 */

export const SITE = {
  name: "Inlet Wire",
  url: "https://inletwire.com",
  host: "inletwire.com",
  tagline: "Your direct line to BC artists",
  locale: "en-CA",
  contactEmail: "contact@inletwire.com", // public address, routes to the brand inbox
  host_person: "Eric Chan",
};

export const PODCAST = {
  // Anchor / Spotify for Creators RSS. Append ?cb=<anything> to skip the CDN cache.
  rss: "https://anchor.fm/s/10edfd0cc/podcast/rss",
  spotifyShowId: "2BTlbhjjXBsV6MECUSUWwY",
  spotifyShowUrl: "https://open.spotify.com/show/2BTlbhjjXBsV6MECUSUWwY",
  appleShowId: "1876137985",
  appleShowUrl: "https://podcasts.apple.com/podcast/id1876137985",
  iheartPodcastId: "322764626",
  iheartShowUrl: "https://www.iheart.com/podcast/1333-inlet-wire-322764626/",
  amazonPodcastId: "de720f67-fe21-4e4e-bd82-5a0e149413e7",
  amazonShowUrl: "https://music.amazon.ca/podcasts/de720f67-fe21-4e4e-bd82-5a0e149413e7/inlet-wire",
  spotifyMarket: "CA",
};

export const PLAYLISTS = {
  // "INLET WIRE : The Sound of BC", the master curated playlist (owned by the Inlet Wire Spotify account)
  soundOfBC: "3o9Iy26RGOBBHNUxe8MXrO",
  // All-episodes playlist
  allEpisodes: "1De8QSqbYa15p5gXO78PDl",
};

export const SOCIAL = {
  instagram: "https://www.instagram.com/inletwire",
  github: "https://github.com/IW2026",
};

export const ANALYTICS = {
  ga4MeasurementId: "G-MYS9YKGZ3B", // public by design, it ships in every page
  // IndexNow key. Public by design: the same value is served at /<key>.txt.
  indexNowKey: "a7f3c9e2b5d1f4a8",
};
