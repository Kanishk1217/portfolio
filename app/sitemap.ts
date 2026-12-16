import type { MetadataRoute } from "next"
import { getAllPosts } from "@/lib/blog"

export const dynamic = "force-static"

const SITE = "https://kanishk-portfolio.pages.dev"

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts().map((p) => ({ url: `${SITE}/blog/${p.slug}`, lastModified: new Date(p.date), priority: 0.6 }))
  return [{ url: SITE, lastModified: new Date(), changeFrequency: "weekly", priority: 1 }, { url: `${SITE}/services`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 }, ...["work", "design", "about", "contact"].map((r) => ({ url: `${SITE}/${r}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 })), { url: `${SITE}/blog`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.7 }, { url: `${SITE}/privacy`, priority: 0.2 }, { url: `${SITE}/terms`, priority: 0.2 }, ...posts]
}
