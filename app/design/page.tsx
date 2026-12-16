import Home from "@/components/home"
import { getAllPosts } from "@/lib/blog"
import { pageMeta } from "@/lib/page-meta"

export const metadata = pageMeta("/design", "Design Work: Websites and Product UI | Kanishk Pansari", "UI/UX and website design by Kanishk Pansari: marketing sites, dashboards and product interfaces, from Figma to shipped code.")

export default function Page() {
  return <Home posts={getAllPosts()} section="design" />
}
