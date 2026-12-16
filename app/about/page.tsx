import Home from "@/components/home"
import { getAllPosts } from "@/lib/blog"
import { pageMeta } from "@/lib/page-meta"

export const metadata = pageMeta("/about", "About Kanishk Pansari: AI Engineer, Designer, Freelancer", "Kanishk Pansari is an AI Software Engineer at Agility and a freelance engineer and designer in Ahmedabad. Experience, skills, education and how he works.")

export default function Page() {
  return <Home posts={getAllPosts()} section="about" />
}
