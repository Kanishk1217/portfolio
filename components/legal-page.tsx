import Link from "next/link"
import Nav from "@/components/nav"

export type LegalSection = { h: string; p: string[] }

export default function LegalPage({ title, updated, intro, sections }: { title: string; updated: string; intro: string; sections: LegalSection[] }) {
  return (
    <div style={{ background: "#000", color: "#ededed", minHeight: "100vh" }}>
      <Nav />
      <main id="main" tabIndex={-1} className="focus:outline-none max-w-[760px] mx-auto px-8 pt-36 pb-24">
        <p className="text-xs font-medium mb-8" style={{ color: "#999" }}>Last updated {updated}</p>
        <h1 className="leading-[1] tracking-[-0.03em] mb-8"
          style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic", fontWeight: 400, fontSize: "clamp(40px, 6vw, 68px)" }}>
          {title}
        </h1>
        <p className="text-[16px] leading-[1.8] mb-14" style={{ color: "#bbb" }}>{intro}</p>
        {sections.map(s => (
          <section key={s.h} className="mb-10" style={{ borderTop: "1px solid #1c1d22", paddingTop: 24 }}>
            <h2 className="text-[20px] mb-4" style={{ fontFamily: "var(--font-playfair)", fontWeight: 400, color: "#ededed" }}>{s.h}</h2>
            {s.p.map((t, i) => <p key={i} className="text-[14px] leading-[1.85] mb-3" style={{ color: "#bbb" }}>{t}</p>)}
          </section>
        ))}
        <Link href="/" className="inline-flex items-center min-h-11 text-xs hover:text-white transition-colors" style={{ color: "#999" }}>← Back to the portfolio</Link>
      </main>
    </div>
  )
}
