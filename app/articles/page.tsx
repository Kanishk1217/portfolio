import Home from "@/components/home"
import { getAllPosts } from "@/lib/blog"
import { pageMeta } from "@/lib/page-meta"

export const metadata = pageMeta("/articles", "Writing: AI Engineering Notes | Kanishk Pansari", "Notes on RAG, citations, model calibration, automation and building AI products, by Kanishk Pansari.")

export default function Page() {
  return <Home posts={getAllPosts()} section="articles" />
}
