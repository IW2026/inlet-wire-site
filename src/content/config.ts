import { defineCollection, z } from "astro:content";

const episodes = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    artist: z.string(),
    episode_number: z.number(),
    publish_date: z.date(),
    spotify_episode_id: z.string().optional(),
    featured_playlist_id: z.string().optional(),
    anchor_audio_url: z.string().optional(),
    description: z.string(),
    // Episode length as "HH:MM:SS" (from the RSS feed's itunes:duration).
    duration: z.string().optional(),
    tags: z.array(z.string()).default([]),
    apple_podcast_url: z.string().optional(),
    has_transcript: z.boolean().default(false),
    hide_photos: z.boolean().default(false),
    draft: z.boolean().default(false),
    // Per-episode platform links — all optional; fall back to show-level URLs if omitted
    youtube_episode_url: z.string().url().optional(),
    iheart_episode_url: z.string().url().optional(),
    // Artist social / web links — all optional
    artist_website: z.string().url().optional(),
    artist_instagram: z.string().url().optional(),
    artist_youtube: z.string().url().optional(),
    artist_facebook: z.string().url().optional(),
    artist_bandcamp: z.string().url().optional(),
    artist_spotify: z.string().url().optional(),
    artist_patreon: z.string().url().optional(),
    artist_tiktok: z.string().url().optional(),
    artist_apple_music: z.string().url().optional(),
    // Local SEO / entity fields — data prep only; not yet displayed on site.
    city: z.string().optional(),
    region: z.string().optional(),
    guests: z.array(z.string()).optional(),
    studio: z.string().optional(),
    producer: z.string().optional(),
    // Optional SEO overrides — affect only <title> and meta description, not visible content.
    seo_title: z.string().optional(),
    seo_description: z.string().optional(),
    // Optional OG image override — root-relative path (e.g. /images/og/ep-01-alt.jpg).
    // Falls back to the auto-derived /images/og/ep-NN.jpg when omitted.
    og_image: z.string().optional(),
    // Set when an episode page gets a meaningful edit (new article body,
    // transcript added, corrected facts). Feeds dateModified + sitemap lastmod.
    // Leave blank for typo fixes so Google is not told the page changed.
    updated_date: z.date().optional(),
    // Schema.org type for the featured artist. MusicGroup covers bands and
    // solo musicians; use Person for a producer/engineer, Organization for a
    // studio, venue or label. Defaults to MusicGroup.
    artist_type: z.enum(["MusicGroup", "Person", "Organization"]).optional(),
    // Key topics actually discussed in the episode (2-6 short phrases).
    // Structured data only, not shown on the page.
    topics: z.array(z.string()).optional(),
    // Hand-picked related episodes (slugs). Shown first in "More like this",
    // then the automatic matches fill any remaining spots.
    related: z.array(z.string()).optional(),
    // Artist music videos from their own YouTube channel, shown after the
    // article as click-to-play embeds (see components/MusicVideos.astro).
    music_videos: z.array(z.object({
      youtube_id: z.string().regex(/^[A-Za-z0-9_-]{11}$/),
      title: z.string(),
    })).optional(),
    // Official demo videos for gear or products discussed in the episode
    // (e.g. a pedal maker's own uploads). Shown after the article as
    // click-to-load cards (see components/DemoVideos.astro). Only add videos
    // published on the guest's own official channel. `youtube_title` and
    // `channel` must match YouTube exactly; they are shown as attribution.
    demo_videos_title: z.string().optional(),
    demo_videos: z.array(z.object({
      youtube_id: z.string().regex(/^[A-Za-z0-9_-]{11}$/),
      label: z.string(),
      youtube_title: z.string(),
      channel: z.string(),
      intro: z.string().optional(),
      product_url: z.string().url().optional(),
      product_name: z.string().optional(),
      // Both from the YouTube page. With both set, the page also gets
      // VideoObject structured data; leave them out if unverified.
      upload_date: z.date().optional(),
      duration: z.string().regex(/^PT(\d+H)?(\d+M)?(\d+S)?$/).optional(), // ISO 8601, e.g. PT2M33S
    })).optional(),
    // A titled list of verified official links (company site, products).
    // Rendered by components/DemoVideos.astro after the demos.
    featured_links_title: z.string().optional(),
    featured_links: z.array(z.object({
      label: z.string(),
      url: z.string().url(),
      note: z.string().optional(),
    })).optional(),
    // "From the episode" gallery — editorial carousel slides.
    // Slides with is_cta_slide: true are suppressed on the website
    // (they are Instagram-only CTAs like "Listen on inletwire.com").
    gallery: z.array(z.object({
      src: z.string(),
      alt: z.string(),
      is_cta_slide: z.boolean().default(false),
    })).optional(),
    // Upcoming live dates for the artist — a small editorial box on the
    // episode page, not a promo blast. Each entry auto-disappears once its
    // last date has passed: filtered out of the build once stale, and also
    // hidden client-side (via data-show-until) so it's correct for visitors
    // between deploys too. Add/update these by hand when you have real,
    // confirmed dates — there's no auto-scraping behind this.
    upcoming_shows: z.array(z.object({
      title: z.string(),           // e.g. "Boys’ Club — Vancouver Fringe"
      venue: z.string().optional(),
      city: z.string().optional(),
      start_date: z.date(),
      end_date: z.date().optional(),   // omit for a single-date show
      ticket_url: z.string().url().optional(),
    })).optional(),
  }),
});

// Transcripts live alongside episodes.
// Filename must match the episode slug (e.g. hillsboro.md → hillsboro.md).
const transcripts = defineCollection({
  type: "content",
  schema: z.object({
    episode_slug: z.string(),
    artist: z.string(),
    title: z.string().optional(),
    // Whom the conversation is between. Used for the transcript header.
    speakers: z.array(z.string()).default(["Eric Chan"]),
    // Optional ISO date for when the transcript itself was finalized.
    transcribed_date: z.date().optional(),
    // Optional meta description, 120 to 155 characters, starting with
    // "Full transcript of Inlet Wire's conversation with <artist>". When
    // omitted, one is built from the episode's description.
    seo_description: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

// Discover guides (/discover/<slug>/). Editorial pages written or approved by
// Eric. A guide is only built when BOTH draft is false AND editor_approved is
// true, so an unfinished or AI-assembled draft can never go live by accident.
// Template and rules: docs/templates/guide.md.
const guides = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    // One or two sentences under the title, and the default meta description.
    dek: z.string(),
    seo_title: z.string().optional(),
    seo_description: z.string().optional(),
    publish_date: z.date(),
    updated_date: z.date().optional(),
    author: z.string().default("Eric Chan"),
    // Episode slugs the guide draws on. Shown as cards and linked in schema.
    featured_episodes: z.array(z.string()).default([]),
    // Optional Spotify playlist to embed (Sound of BC by default if omitted).
    playlist_id: z.string().optional(),
    // External sources cited in the guide (other podcasts, outlets, venues).
    sources: z.array(z.object({ title: z.string(), url: z.string().url() })).default([]),
    // Optional share image (1200x630) under /public.
    og_image: z.string().optional(),
    // Order on the /discover/ hub (lower first).
    order: z.number().default(100),
    editor_approved: z.boolean().default(false),
    draft: z.boolean().default(true),
  }),
});

export const collections = { episodes, transcripts, guides };
