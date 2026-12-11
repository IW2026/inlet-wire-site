/**
 * Inlet Wire's identity, written once.
 *
 * Every place that describes the show (homepage meta + JSON-LD, About,
 * Media Kit, llms.txt) reads from here, so search engines, AI systems,
 * directories and people all get the same facts in the same words.
 *
 * Rules: only verifiable facts. Don't say "Canada's best" or imply we cover
 * every province. BC is the editorial focus; "Canadian" describes where the
 * show is from. Keep the tagline exactly as is. No em dashes.
 */

export const TAGLINE = "Your direct line to BC artists.";

/** One sentence. Directories, bios, short citations. */
export const SHORT_DESCRIPTION =
  "Inlet Wire is an independent Canadian music podcast from Metro Vancouver, hosted by Eric Chan, with short weekly interviews with artists from British Columbia.";

/** One paragraph. Press, directory listings, the PodcastSeries description. */
export const LONG_DESCRIPTION =
  "Inlet Wire is an independently produced Canadian music podcast based in Metro Vancouver, British Columbia. Host and producer Eric Chan sits down each week with independent artists, bands, songwriters, producers and music people from BC, emerging and established, for a short, edited conversation about how the work took shape and what it meant at the time. Every episode has its own page with an original article, and most have a full transcript, building an open archive of Western Canadian music culture.";

/** Homepage <title> and meta description (search results). */
export const HOME_TITLE = "Inlet Wire | Canadian Independent Music Podcast & BC Artist Interviews";
export const HOME_DESCRIPTION =
  "Discover independent Canadian music through short weekly interviews with artists, bands, songwriters and producers from British Columbia. Hosted by Eric Chan.";

/** Plain facts. Shown on the Media Kit and About pages and used in llms.txt. */
export const FACTS = {
  format: "Weekly, short-form, edited interviews (about 10 to 15 minutes)",
  focus:
    "Independent artists, bands, songwriters, producers and music professionals from British Columbia, emerging and established",
  basedIn: "Metro Vancouver, British Columbia, Canada",
  host: "Eric Chan (host and producer)",
  launched: "February 2026",
  language: "English",
  schedule: "New episodes on Mondays",
};

export const SITE_URL = "https://inletwire.com/";

/**
 * Official profiles. Only accounts Inlet Wire runs, each checked live
 * (2026-12-11). Facebook is linked in the footer but its page sits behind a
 * login wall and couldn't be confirmed, so it stays out of sameAs until Eric
 * confirms it (then add PROFILES.facebook to SAME_AS below).
 */
export const PROFILES = {
  spotify: "https://open.spotify.com/show/2BTlbhjjXBsV6MECUSUWwY",
  apple: "https://podcasts.apple.com/podcast/id1876137985",
  iheart: "https://www.iheart.com/podcast/1333-inlet-wire-322764626/",
  amazon: "https://music.amazon.ca/podcasts/de720f67-fe21-4e4e-bd82-5a0e149413e7/inlet-wire",
  youtube: "https://www.youtube.com/@inletwire",
  instagram: "https://www.instagram.com/inletwire",
  tiktok: "https://www.tiktok.com/@inletwire",
  facebook: "https://www.facebook.com/inletwire",
  rss: "https://anchor.fm/s/10edfd0cc/podcast/rss",
};

/** Profiles used as schema.org sameAs for the Organization. Confirmed only. */
export const SAME_AS = [PROFILES.spotify, PROFILES.apple, PROFILES.youtube, PROFILES.instagram, PROFILES.tiktok];

export const CONTACT_EMAIL = "contact@inletwire.com";

/**
 * Third-party recognition. Add an entry only after checking the live page
 * yourself, and record the date you checked. Rankings move, so we state the
 * listing, not a rank.
 */
export const RECOGNITION: { name: string; url: string; checked: string }[] = [
  {
    name: "FeedSpot, Best British Columbia Music Podcasts",
    url: "https://podcast.feedspot.com/british_columbia_music_podcasts/",
    checked: "2026-12-11",
  },
];

/** Shared schema.org IDs so every page points at the same entities. */
export const IDS = {
  organization: "https://inletwire.com/#organization",
  website: "https://inletwire.com/#website",
  podcast: "https://inletwire.com/#podcast",
  host: "https://inletwire.com/#eric-chan",
};

export const ADDRESS = {
  "@type": "PostalAddress",
  addressLocality: "Metro Vancouver",
  addressRegion: "BC",
  addressCountry: "CA",
};
