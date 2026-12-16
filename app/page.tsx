import type { Metadata } from "next"
import { getAllPosts } from "@/lib/blog"
import Home from "@/components/home"

const SITE = "https://kanishk-portfolio.pages.dev"
const TITLE = "Kanishk Pansari: AI Engineer and UI/UX Designer | Portfolio"
const OG_ALT = "Kanishk Pansari, AI engineer who also designs: RAG systems, apps and websites"
const DESCRIPTION =
  "Kanishk Pansari is an AI engineer and UI/UX designer in Ahmedabad, India. RAG systems on AWS, full-stack and mobile apps, plus website and product design, with services and a blog."

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Kanishk Pansari",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en",
    images: [{ url: "/og-v2.png", width: 1200, height: 630, alt: OG_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/og-v2.png", width: 1200, height: 630, alt: OG_ALT }],
  },
}

const EMAIL = "kanishkpansari1217@gmail.com"
const GITHUB = "https://github.com/Kanishk1217"
const LINKEDIN = "https://www.linkedin.com/in/kanishk-pansari-8b60a2356/"

const SERVICES = [
  "RAG document Q&A with citations",
  "Website design and build",
  "Mobile app (iOS and Android)",
  "Predictive models and scoring APIs",
  "Data dashboards and analytics",
  "Workflow automation (make.com, n8n, Apps Script)",
  "Full AI product build",
]

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE}/#person`,
      name: "Kanishk Pansari",
      alternateName: ["Kanishk Pansari AI Engineer", "Kanishk Pansari Portfolio"],
      url: SITE,
      image: `${SITE}/avatar.jpg`,
      email: EMAIL,
      jobTitle: "AI Software Engineer and UI/UX Designer",
      description: DESCRIPTION,
      worksFor: { "@type": "Organization", name: "Agility" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "New L J Institute of Engineering & Technology" },
      address: { "@type": "PostalAddress", addressLocality: "Ahmedabad", addressRegion: "Gujarat", addressCountry: "IN" },
      knowsAbout: ["UI/UX design", "Web design", "Design systems", "Figma", "Retrieval-augmented generation", "AI engineering", "Machine learning", "FastAPI", "Next.js", "Flutter", "AWS Lambda", "Workflow automation"],
      sameAs: [GITHUB, LINKEDIN],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: SITE,
      name: "Kanishk Pansari",
      description: DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": `${SITE}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE}/#profile`,
      url: SITE,
      name: TITLE,
      mainEntity: { "@id": `${SITE}/#person` },
      isPartOf: { "@id": `${SITE}/#website` },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE}/#service`,
      name: "Kanishk Pansari",
      url: SITE,
      email: EMAIL,
      image: `${SITE}/avatar.jpg`,
      areaServed: "Worldwide",
      address: { "@type": "PostalAddress", addressLocality: "Ahmedabad", addressRegion: "Gujarat", addressCountry: "IN" },
      founder: { "@id": `${SITE}/#person` },
      sameAs: [GITHUB, LINKEDIN],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services",
        itemListElement: SERVICES.map((name) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name },
        })),
      },
    },
  ],
}

// Server shell: reads the MDX frontmatter so the homepage Writing list is the
// same source of truth as /blog. It used to be a hardcoded array here, which had
// silently drifted from the posts (stale dates, slug ordering, edited titles).
export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Home posts={getAllPosts()} />
    </>
  )
}
