import { getCollection } from "astro:content";

/**
 * Guides that are allowed on the live site: not a draft AND approved by the
 * editor. Everything that builds /discover/ (pages, footer link, sitemap) goes
 * through this one function.
 */
// Skip the lookup entirely while the folder only holds _README.md, so builds
// don't print an "empty collection" warning on every page.
const guideFiles = Object.keys(import.meta.glob("../content/guides/*.{md,mdx}")).filter((f) => !/\/_[^/]*$/.test(f));

export async function publishedGuides() {
  if (!guideFiles.length) return [];
  const all = await getCollection("guides", ({ data }) => !data.draft && data.editor_approved);
  return all.sort((a, b) => a.data.order - b.data.order || +b.data.publish_date - +a.data.publish_date);
}
