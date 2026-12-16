import type { MetadataRoute } from "next"

export const dynamic = "force-static"

// Search and AI answer engines are welcome: the goal of this site is to be found and quoted accurately.
const AI_BOTS = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Google-Extended", "Applebot-Extended"]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/admin" },
      { userAgent: AI_BOTS, allow: "/", disallow: "/admin" },
    ],
    sitemap: "https://kanishk-portfolio.pages.dev/sitemap.xml",
    host: "https://kanishk-portfolio.pages.dev",
  }
}
