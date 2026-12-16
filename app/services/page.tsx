import type { Metadata } from "next"
import Link from "next/link"
import { Mail } from "lucide-react"
import Nav from "@/components/nav"
import { services } from "@/lib/services"

export const metadata: Metadata = {
  title: "Services: AI Engineer for Hire | Kanishk Pansari",
  description: "Hire Kanishk Pansari, an AI engineer in Ahmedabad: RAG document Q&A with citations, predictive models, websites, mobile apps and workflow automation, with clear pricing.",
  alternates: { canonical: "/services" },
  openGraph: { type: "website", url: "/services", title: "Services: AI Engineer for Hire | Kanishk Pansari", description: "RAG document Q&A, websites, mobile apps, predictive models and automation, with clear pricing.", images: [{ url: "/og-v2.png", width: 1200, height: 630, alt: "Kanishk Pansari, AI Engineer" }] },
  twitter: { card: "summary_large_image", images: ["/og-v2.png"] },
}

const retainerIncludes = [
  "Bug fixes & updates within 48h",
  "Monthly feature additions",
  "Hosting & uptime management",
  "Weekly status report",
  "Monthly strategy call",
  "Priority support",
]

const process = [
  { step: "01", title: "Discovery call", desc: "30 minutes to understand your data, your goal, and what success looks like." },
  { step: "02", title: "Scoped proposal", desc: "A clear spec with timeline, deliverables, and price. No surprises." },
  { step: "03", title: "Build sprint", desc: "Weekly check-ins. You see real progress, not a black box." },
  { step: "04", title: "Delivery + handoff", desc: "Live product, source code, and a walkthrough. You own everything." },
]

const faqs = [
  { q: "Do you take freelance AI projects?", a: "Yes. I run an independent practice with years of experience and many professional clients, alongside my role as AI Software Engineer at Agility. I take projects up to 50 hours a week, on India time (IST). Client work is under NDA, so examples are anonymised and walkthroughs are on request." },
  { q: "What does a RAG document Q&A system cost?", a: "Typically $3,200 to $6,500 over two to four weeks. That covers ingestion with an OCR fallback, retrieval, answers that cite the page and line they came from, a chat interface and deployment on AWS or Cloudflare." },
  { q: "How do the answers cite their sources?", a: "Documents are split into chunks that remember the page and line they started on. The model answers only from the retrieved chunks, and every value links back to its page and line. If a value appears in several places, all locations are listed." },
  { q: "Can you design the product as well as build it?", a: "Yes. I design the interfaces myself, from Figma to shipped code: websites, product screens and design systems. A website design and build typically costs $1,500 to $3,800 over one to three weeks." },
  { q: "Which stack do you work in?", a: "Python and FastAPI, Node.js, TypeScript with Next.js and React, Flutter for mobile, PostgreSQL with pgvector, and AWS (Lambda, S3, Bedrock) or Cloudflare for hosting." },
  { q: "How do we start?", a: "Email me with the goal and the data or documents involved. I reply with questions, then a fixed quote, scope and timeline in writing before any work begins." },
]

const SITE = "https://kanishk-portfolio.pages.dev"
const money = (range: string) => (range.match(/\d[\d,]*/g) ?? []).map(n => Number(n.replace(/,/g, "")))
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE}/#service`,
      name: "Kanishk Pansari: AI engineering and design services",
      url: `${SITE}/services`,
      provider: { "@id": `${SITE}/#person` },
      areaServed: "Worldwide",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services",
        itemListElement: services.map(sv => {
          const [lo, hi] = money(sv.price)
          return {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: sv.name, description: sv.description },
            priceSpecification: { "@type": "PriceSpecification", priceCurrency: "USD", minPrice: lo, ...(hi ? { maxPrice: hi } : {}) },
          }
        }),
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE}/services` },
      ],
    },
  ],
}

export default function ServicesPage() {
  return (
    <div style={{ background: "#000", color: "#ededed", minHeight: "100vh" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav />
      <main id="main" tabIndex={-1} className="focus:outline-none">

      {/* Hero */}
      <section className="max-w-[1200px] mx-auto px-8 pt-36 pb-24">
        <p className="text-xs font-medium mb-10" style={{ color: "#777" }}>Services</p>
        <h1
          className="text-[clamp(52px,7vw,88px)] leading-[0.9] tracking-[-0.03em] mb-8"
          style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic", fontWeight: 400 }}
        >
          What I Build
        </h1>
        <p className="text-[17px] leading-[1.7] max-w-[480px]" style={{ color: "#999" }}>
          RAG document Q&A, predictive models, websites, mobile apps, automation and full-stack products. Every engagement starts with your goal and ends with something that works{" "}
          <em style={{ color: "#fff", fontFamily: "var(--font-playfair)" }}>in production</em>.
        </p>
      </section>

      {/* Service list */}
      <section className="max-w-[1200px] mx-auto px-8 pb-0" style={{ borderTop: "1px solid #1c1d22" }}>
        {services.map((s) => (
          <div key={s.num} className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-12 py-16"
            style={{ borderBottom: "1px solid #1c1d22" }}>
            <div>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-xs font-medium" style={{ color: "#999" }}>{s.num}</span>
                <span className="text-xs px-2.5 py-1 rounded-full" style={{ border: "1px solid #1c1d22", color: "#999" }}>
                  {s.timeline}
                </span>
              </div>
              <h2 className="leading-[1.1] tracking-[-0.02em] mb-4"
                style={{ fontFamily: "var(--font-playfair)", fontWeight: 400, color: "#ededed", fontSize: "clamp(24px,3vw,36px)" }}>
                {s.name}
              </h2>
              <p className="text-[20px] font-medium mb-6" style={{ color: "#fff" }}>{s.price}</p>
              <p className="text-[14px] leading-[1.8] mb-6 max-w-[500px]" style={{ color: "#999" }}>{s.description}</p>
              <p className="text-xs mb-8" style={{ color: "#999" }}>
                Best for: <span style={{ color: "#999" }}>{s.bestFor}</span>
              </p>
              <a href={`mailto:kanishkpansari1217@gmail.com?subject=${encodeURIComponent(s.subject)}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-medium transition-colors hover:bg-[#e8e8e8]"
                style={{ background: "#fff", color: "#000", borderRadius: 3 }}>
                <Mail className="w-3.5 h-3.5" /> Get a Quote
              </a>
            </div>
            <div className="lg:pt-14">
              <p className="text-xs font-medium mb-4" style={{ color: "#999" }}>Includes</p>
              <div style={{ borderTop: "1px solid #1c1d22" }}>
                {s.includes.map((item, j) => (
                  <div key={j} className="flex items-center gap-3 py-3" style={{ borderBottom: "1px solid #1c1d22" }}>
                    <span className="text-xs" style={{ color: "#fff" }}>→</span>
                    <span className="text-xs" style={{ color: "#999" }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Monthly Retainer Add-On */}
      <section className="max-w-[1200px] mx-auto px-8 py-20" style={{ borderTop: "1px solid #1c1d22" }}>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-16 items-start">
          <div>
            <p className="text-xs font-medium mb-6" style={{ color: "#fff" }}>Add-On · Available with any project</p>
            <h2
              className="text-[clamp(32px,4.5vw,52px)] leading-[1.05] tracking-[-0.025em] mb-6"
              style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic", fontWeight: 400 }}
            >
              Monthly Retainer
            </h2>
            <p className="text-[28px] font-medium mb-6" style={{ color: "#fff" }}>$400 – $900 / month</p>
            <p className="text-[15px] leading-[1.8] mb-8 max-w-[460px]" style={{ color: "#999" }}>
              This is where recurring revenue lives, for both of us. After launch, the product needs to grow. Bug fixes within 48 hours, monthly feature additions, hosting fully managed,
              and a weekly status report. One contact, no hourly billing, no surprises.
            </p>
            <p className="text-xs mb-10" style={{ color: "#aaa" }}>
              Best for: <span style={{ color: "#999" }}>Businesses that want the product to keep evolving without managing a dev relationship.</span>
            </p>
            <a href="mailto:kanishkpansari1217@gmail.com?subject=Retainer%20Inquiry"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-medium transition-colors hover:bg-[#e8e8e8]"
              style={{ background: "#fff", color: "#000", borderRadius: 3 }}>
              <Mail className="w-3.5 h-3.5" /> Discuss Retainer
            </a>
          </div>
          <div>
            <p className="text-xs font-medium mb-4" style={{ color: "#aaa" }}>Includes</p>
            <div style={{ borderTop: "1px solid #1c1d22" }}>
              {retainerIncludes.map((item, j) => (
                <div key={j} className="flex items-center gap-3 py-3" style={{ borderBottom: "1px solid #1c1d22" }}>
                  <span className="text-xs" style={{ color: "#fff" }}>→</span>
                  <span className="text-xs" style={{ color: "#999" }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-[1200px] mx-auto px-8 py-24" style={{ borderTop: "1px solid #1c1d22" }}>
        <h2 className="text-[clamp(32px,4vw,48px)] leading-[1] tracking-[-0.025em] mb-12"
          style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic", fontWeight: 400 }}>
          Questions
        </h2>
        <div className="max-w-[760px]" style={{ borderTop: "1px solid #1c1d22" }}>
          {faqs.map(f => (
            <details key={f.q} className="group py-5" style={{ borderBottom: "1px solid #1c1d22" }}>
              <summary className="flex items-center justify-between gap-6 text-[15px] cursor-pointer list-none" style={{ color: "#ededed" }}>
                {f.q}
                <span aria-hidden="true" className="text-[18px] transition-transform duration-200 group-open:rotate-45" style={{ color: "#999" }}>+</span>
              </summary>
              <p className="text-[14px] leading-[1.8] mt-4" style={{ color: "#bbb" }}>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="max-w-[1200px] mx-auto px-8 py-28" style={{ borderTop: "1px solid #1c1d22" }}>
        <h2 className="text-[clamp(32px,4vw,48px)] leading-[1] tracking-[-0.025em] mb-16"
          style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic", fontWeight: 400 }}>
          How it works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4" style={{ border: "1px solid #1c1d22" }}>
          {process.map((p, i) => (
            <div key={p.step} className="px-6 py-8"
              style={{ background: "#000", borderRight: i < 3 ? "1px solid #1c1d22" : "none" }}>
              <p className="text-xs font-medium mb-5" style={{ color: "#999" }}>{p.step}</p>
              <p className="text-[15px] font-medium mb-3" style={{ color: "#ededed" }}>{p.title}</p>
              <p className="text-[13px] leading-relaxed" style={{ color: "#999" }}>{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-[1200px] mx-auto px-8 py-28" style={{ borderTop: "1px solid #1c1d22" }}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <h2 className="text-[clamp(32px,4.5vw,52px)] leading-[1] tracking-[-0.025em] mb-4"
              style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic", fontWeight: 400 }}>
              Ready to start?
            </h2>
            <p className="text-[15px]" style={{ color: "#999" }}>Send a message. I reply within 24 hours.</p>
          </div>
          <a href="mailto:kanishkpansari1217@gmail.com?subject=Project%20Inquiry"
            className="inline-flex items-center gap-2 px-6 py-3 text-[13px] font-medium transition-colors hover:bg-[#e8e8e8] flex-shrink-0"
            style={{ background: "#fff", color: "#000", borderRadius: 3 }}>
            <Mail className="w-3.5 h-3.5" /> kanishkpansari1217@gmail.com
          </a>
        </div>
      </section>

      <footer className="max-w-[1200px] mx-auto px-8 py-10" style={{ borderTop: "1px solid #1c1d22" }}>
        <div className="flex items-center justify-between">
          <Link href="/" className="text-xs transition-colors hover:text-[#ededed]" style={{ color: "#777" }}>
            ← Back to Home
          </Link>
          <p className="text-xs" style={{ color: "#aaa" }}>© 2026 Kanishk Pansari</p>
        </div>
      </footer>
      </main>
    </div>
  )
}
