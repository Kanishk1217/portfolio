import type { Metadata } from "next"

export function pageMeta(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    // The same long page serves every section path, so search engines should index the root.
    alternates: { canonical: "/" },
    openGraph: { type: "website", url: path, title, description, images: [{ url: "/og-v2.png", width: 1200, height: 630, alt: "Kanishk Pansari, AI Engineer and UI/UX Designer" }] },
    twitter: { card: "summary_large_image", title, description, images: ["/og-v2.png"] },
  }
}
