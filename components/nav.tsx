"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { SiGithub } from "react-icons/si"
import { Menu, X } from "lucide-react"

const LINKS = [
  { label: "Work", href: "/work" },
  { label: "Design", href: "/design" },
  { label: "About", href: "/about" },
  { label: "Writing", href: "/articles" },
  { label: "Services", href: "/services" },
]

// On the long page, a nav click scrolls to the section and shows a clean path (/about) instead of a hash.
export function goTo(e: React.MouseEvent<HTMLAnchorElement>, href: string, after?: () => void) {
  const el = document.getElementById(href.slice(1))
  if (!el) return
  e.preventDefault()
  after?.()
  el.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" })
  history.pushState(null, "", href)
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24)
    window.addEventListener("scroll", handler, { passive: true })
    return () => window.removeEventListener("scroll", handler)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); toggle.current?.focus() } }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  const link = "py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
  return (
    <>
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:bg-white focus:text-black focus:rounded">Skip to main content</a>
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-14 flex items-center justify-between px-5 sm:px-8 transition-all duration-300 ${
        scrolled || open ? "bg-background/90 backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
    >
      <Link href="/" className="flex items-center gap-2.5 mr-3 text-white hover:text-white transition-colors select-none" aria-label="Kanishk Pansari, home">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.svg" alt="" width={28} height={28} className="hidden sm:block w-7 h-7 rounded-[7px]" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/avatar.jpg" alt="" width={32} height={32} className="w-8 h-8 rounded-full object-cover" style={{ border: "1px solid #333" }} />
        <span className="text-[18px] sm:text-[22px] leading-none whitespace-nowrap" style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic", fontWeight: 400 }}>
          Kanishk Pansari
        </span>
      </Link>

      <nav aria-label="Primary" className="flex items-center gap-3 lg:gap-7">
        {LINKS.map(l => (
          <a key={l.label} href={l.href} onClick={e => l.href !== "/services" && goTo(e, l.href)} className={`hidden md:inline ${link}`}>{l.label}</a>
        ))}
        <a
          href="https://github.com/Kanishk1217"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline text-muted-foreground hover:text-foreground transition-colors"
          aria-label="GitHub"
        >
          <SiGithub className="w-[15px] h-[15px]" />
        </a>
        <Link
          href="/contact"
          onClick={e => goTo(e, "/contact")}
          className="inline-flex items-center px-3.5 py-1.5 text-[13px] font-medium text-white border border-white/30 hover:bg-white/10 hover:border-white/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-colors"
          style={{ borderRadius: 3 }}
        >
          Get in touch
        </Link>
        <button
          ref={toggle}
          type="button"
          className="md:hidden w-9 h-9 inline-flex items-center justify-center text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(o => !o)}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="md:hidden absolute top-14 left-0 right-0 px-5 py-4 bg-[#050505] border-b border-border">
          <ul className="flex flex-col">
            {LINKS.map(l => (
              <li key={l.label}>
                <a href={l.href} onClick={e => { if (l.href !== "/services") goTo(e, l.href, () => setOpen(false)); else setOpen(false) }}
                  className="block py-3 text-[15px] text-foreground border-b border-border/60 focus-visible:outline-2 focus-visible:outline-white">{l.label}</a>
              </li>
            ))}
            <li>
              <a href="https://github.com/Kanishk1217" target="_blank" rel="noopener noreferrer"
                className="block py-3 text-[15px] text-foreground focus-visible:outline-2 focus-visible:outline-white">GitHub</a>
            </li>
          </ul>
        </div>
      )}
    </header>
    </>
  )
}
