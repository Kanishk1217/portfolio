import Home from "@/components/home"
import { getAllPosts } from "@/lib/blog"
import { pageMeta } from "@/lib/page-meta"

export const metadata = pageMeta("/contact", "Contact Kanishk Pansari | Hire an AI Engineer", "Get in touch about RAG document Q&A, websites, mobile apps, predictive models or workflow automation. Replies with a fixed quote and timeline.")

export default function Page() {
  return <Home posts={getAllPosts()} section="contact" />
}
