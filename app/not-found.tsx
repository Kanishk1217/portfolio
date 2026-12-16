import Link from "next/link"
import Nav from "@/components/nav"

export default function NotFound() {
  return (
    <div style={{ background: "#000", color: "#ededed", minHeight: "100vh" }}>
      <Nav />
      <main id="main" tabIndex={-1} className="focus:outline-none max-w-[1200px] mx-auto px-8 pt-44 pb-24">
        <p className="text-xs font-medium mb-8" style={{ color: "#999" }}>404</p>
        <h1 className="leading-[0.95] tracking-[-0.03em] mb-6"
          style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic", fontWeight: 400, fontSize: "clamp(44px, 7vw, 88px)" }}>
          That page is not here.
        </h1>
        <p className="text-[16px] leading-[1.7] mb-10" style={{ color: "#bbb", maxWidth: 440 }}>
          The link may be old, or the page moved. The work, the writing and the contact form are all one click away.
        </p>
        <div className="flex gap-3 flex-wrap">
          <Link href="/" className="inline-flex items-center px-5 py-2.5 text-[13px] font-medium" style={{ background: "#fff", color: "#000", borderRadius: 3 }}>Back to the portfolio</Link>
          <Link href="/blog" className="inline-flex items-center px-5 py-2.5 text-[13px] font-medium" style={{ border: "1px solid #1c1d22", color: "#ccc", borderRadius: 3 }}>Read the writing</Link>
        </div>
      </main>
    </div>
  )
}
