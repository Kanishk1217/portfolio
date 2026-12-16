import { SectionPage, AboutSection, CapabilitySection, CredentialsSection } from "@/components/home"
import { pageMeta } from "@/lib/page-meta"

export const metadata = pageMeta("/about", "About Kanishk Pansari: AI Engineer, Designer, Freelancer", "Kanishk Pansari is an AI Software Engineer at Agility and a freelance engineer and designer in Ahmedabad. Experience, skills, education and how he works.")

export default function AboutPage() {
  return (
    <SectionPage title="About Kanishk Pansari">
      <AboutSection />
      <CapabilitySection />
      <CredentialsSection />
    </SectionPage>
  )
}
