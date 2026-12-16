import { SectionPage, ContactSection } from "@/components/home"
import { pageMeta } from "@/lib/page-meta"

export const metadata = pageMeta("/contact", "Contact Kanishk Pansari | Hire an AI Engineer", "Get in touch about RAG document Q&A, websites, mobile apps, predictive models or workflow automation. Replies with a fixed quote and timeline.")

export default function ContactPage() {
  return (
    <SectionPage title="Contact">
      <ContactSection />
    </SectionPage>
  )
}
