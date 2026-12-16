import { SectionPage, AutomationSection, WorkSection } from "@/components/home"
import { pageMeta } from "@/lib/page-meta"

export const metadata = pageMeta("/work", "Work: AI Systems and Products | Kanishk Pansari", "Selected AI, full-stack and mobile projects by Kanishk Pansari: RAG on AWS, a client operations platform, a wellness app and automation pipelines.")

export default function WorkPage() {
  return (
    <SectionPage title="Work">
      <WorkSection />
      <AutomationSection />
    </SectionPage>
  )
}
