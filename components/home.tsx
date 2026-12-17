"use client"

import {
  motion,
  useScroll,
  useMotionValue,
  useSpring,
  useInView,
  useMotionValueEvent,
  useTransform,
  MotionConfig,
  useReducedMotion,
  type MotionValue,
} from "framer-motion"
import { useState, useEffect, useRef } from "react"
import { Mail, ExternalLink, ArrowRight, Rocket, Sheet, Moon, Sparkles, Split, Globe, FileText, MessageSquare, Type, Code, FileSearch, Clock, Search, Bell, Eye, Plus, Upload, Trash2, Mic, Send, ChevronDown, ThumbsUp, ThumbsDown, Copy, RefreshCw, Building2, Pencil, Check, X, Menu as MenuIcon, ZoomIn } from "lucide-react"
import { SiGithub, SiPython, SiTypescript, SiPostgresql, SiFastapi, SiReact, SiNextdotjs, SiPytorch, SiScikitlearn, SiDocker, SiFlutter, SiSupabase, SiCloudflare, SiTailwindcss, SiGithubactions, SiNodedotjs } from "react-icons/si"
import Link from "next/link"
import Nav, { goTo } from "@/components/nav"
import ContactForm from "@/components/contact-form"
import { services as allServices } from "@/lib/services"
import type { PostMeta } from "@/lib/blog"
import dynamic from "next/dynamic"
const BackgroundScene = dynamic(() => import("@/components/background-scene"), { ssr: false })

const LinkedInIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)

// The inner element starts translated 105% down, which puts it fully outside the
// overflow-hidden wrapper's clip rect. IntersectionObserver intersection is
// computed *after* ancestor clipping, so whileInView on the inner element never
// fired and every heading stayed hidden. Observe the un-translated wrapper
// instead and drive the child from that.
function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-32px" })
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "105%" }}
        animate={inView ? { y: "0%" } : { y: "105%" }}
        transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  )
}

function FadeUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-48px" }}
      transition={{ duration: 0.65, delay, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  )
}

function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(mx, { stiffness: 140, damping: 18 })
  const ry = useSpring(my, { stiffness: 140, damping: 18 })
  return (
    <motion.div
      ref={ref}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onMouseMove={(e) => {
        const r = ref.current?.getBoundingClientRect()
        if (!r) return
        mx.set(((e.clientY - r.top) / r.height - 0.5) * 4)
        my.set(((e.clientX - r.left) / r.width - 0.5) * -4)
      }}
      onMouseLeave={() => { mx.set(0); my.set(0) }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function SpotlightCard({ children, className = "", style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  const [pos, setPos] = useState({ x: 0, y: 0, on: false })
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={style}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        setPos({ x: e.clientX - r.left, y: e.clientY - r.top, on: true })
      }}
      onMouseLeave={() => setPos((p) => ({ ...p, on: false }))}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: pos.on ? 1 : 0,
          background: `radial-gradient(240px circle at ${pos.x}px ${pos.y}px, rgba(255,255,255,0.04), transparent 70%)`,
        }}
      />
      {children}
    </div>
  )
}

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const reduce = useReducedMotion()
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!inView) return
    if (reduce) { setVal(to); return }
    let start = 0
    const tick = (ts: number) => {
      if (!start) start = ts
      const p = Math.min((ts - start) / 1400, 1)
      setVal(Math.floor((1 - Math.pow(1 - p, 3)) * to))
      if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [inView, to, reduce])
  return <span ref={ref}>{val}{suffix}</span>
}

// ─── Hero Insight Stream ─────────────────────────────────────────────────────
type InsightSeg = { t: string; amber?: boolean }

const INSIGHTS: InsightSeg[][] = [
  [{ t: "Revenue gap closed - " }, { t: "+$18.4k", amber: true }, { t: " recovered" }],
  [{ t: "Churn risk: " }, { t: "2.3%", amber: true }, { t: " flagged, baseline 1.8%" }],
  [{ t: "Segments detected: " }, { t: "3 clusters", amber: true }, { t: " in Q4 cohort" }],
  [{ t: "Week 11 anomaly: " }, { t: "revenue spike +34%", amber: true }],
  [{ t: "Model confidence: " }, { t: "94.2%", amber: true }, { t: " - deployed" }],
]

const INSIGHT_LENGTHS = INSIGHTS.map(segs => segs.reduce((n, s) => n + s.t.length, 0))

function HeroInsightStream() {
  const [lines, setLines] = useState<{ typed: number }[]>([])
  const [fade, setFade] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce) { setLines(INSIGHTS.map((_, i) => ({ typed: INSIGHT_LENGTHS[i] }))); return }
    let dead = false
    const wait = (ms: number) => new Promise<void>(res => setTimeout(res, ms))

    const run = async () => {
      while (!dead) {
        setFade(false)
        setLines([])

        for (let i = 0; i < INSIGHTS.length; i++) {
          if (dead) return
          setLines(prev => [...prev, { typed: 0 }])

          for (let c = 1; c <= INSIGHT_LENGTHS[i]; c++) {
            if (dead) return
            await wait(28)
            setLines(prev => {
              const next = [...prev]
              next[i] = { typed: c }
              return next
            })
          }

          if (i < INSIGHTS.length - 1) await wait(420)
        }

        await wait(1800)
        setFade(true)
        await wait(750)
      }
    }

    run()
    return () => { dead = true }
  }, [reduce])

  const renderLine = (segs: InsightSeg[], typed: number) => {
    let rem = typed
    return segs.map((seg, si) => {
      if (rem <= 0) return null
      const show = Math.min(seg.t.length, rem)
      rem = Math.max(0, rem - seg.t.length)
      return (
        <span key={si} style={{ color: seg.amber ? "#f97316" : "#888" }}>
          {seg.t.slice(0, show)}
        </span>
      )
    })
  }

  return (
    <div className="w-full rounded-xl overflow-hidden" style={{ border: "1px solid #1c1d22", background: "#050508" }}>
      <div className="flex items-center gap-2.5 px-6 py-4" style={{ borderBottom: "1px solid #111116", background: "#060609" }}>
        <span className="text-xs font-medium" style={{ color: "#999" }}>Example output</span>
      </div>

      <div
        className="px-6 py-6 font-mono text-[13px] leading-[2.2]"
        style={{
          height: 260,
          overflow: "hidden",
          opacity: fade ? 0 : 1,
          transition: fade ? "opacity 0.75s ease" : "none",
        }}
      >
        {lines.map((line, i) => (
          <div key={i} className="flex items-baseline gap-2.5">
            <span className="flex-shrink-0" style={{ color: "#777" }}>→</span>
            <span>
              {renderLine(INSIGHTS[i], line.typed)}
              {i === lines.length - 1 && (
                <motion.span style={{ color: "#fff" }}
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.52, repeat: Infinity, repeatType: "reverse" }}>
                  ▌
                </motion.span>
              )}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Window Chrome ────────────────────────────────────────────────────────────
function WindowChrome({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3 flex-shrink-0" style={{ borderBottom: "1px solid #1c1d22", background: "#050505" }}>
      <div className="flex items-center gap-1.5">
        <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#ff5f57" }} />
        <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#febc2e" }} />
        <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#28c840" }} />
      </div>
      <span className="font-mono text-[9px] mx-auto" style={{ color: "#999" }}>{title}</span>
    </div>
  )
}

// ─── Product Mockups ──────────────────────────────────────────────────────────
function BusinessAnalyzerMockup() {
  const bars = [
    { label: "Oct", rev: 62, pred: 68 }, { label: "Nov", rev: 74, pred: 71 },
    { label: "Dec", rev: 58, pred: 65 }, { label: "Jan", rev: 81, pred: 78 },
    { label: "Feb", rev: 69, pred: 75 }, { label: "Mar", rev: 94, pred: 88 },
    { label: "Apr", rev: 87, pred: 90 },
  ]
  return (
    <div className="flex flex-col h-full" style={{ background: "transparent" }}>
      <WindowChrome title="business-analysis-3h9.pages.dev" />
      <div className="flex items-center gap-5 px-4 py-2.5 flex-shrink-0" style={{ borderBottom: "1px solid #1c1d22", background: "#050505" }}>
        <span className="font-mono text-[10px] font-bold" style={{ color: "#ededed", letterSpacing: "0.12em" }}>BA</span>
        {["Dashboard", "Analysis", "Reports"].map((item, i) => (
          <span key={item} className="font-mono text-[9px]" style={{ color: i === 0 ? "#ededed" : "#7a7a7a" }}>{item}</span>
        ))}
      </div>
      <div className="flex flex-1 overflow-hidden">
        <div className="flex-shrink-0 w-[110px] flex flex-col gap-0.5 py-3 px-2" style={{ borderRight: "1px solid #1c1d22", background: "#030303" }}>
          {[["Overview", true], ["Revenue", false], ["Customers", false], ["Predictions", false], ["Settings", false]].map(([label, active]) => (
            <div key={label as string} className="px-2.5 py-1.5 rounded-[3px]" style={{ background: active ? "#0f0f0f" : "transparent" }}>
              <span className="font-mono text-[9px]" style={{ color: active ? "#ededed" : "#7a7a7a" }}>{label as string}</span>
            </div>
          ))}
        </div>
        <div className="flex-1 overflow-hidden flex flex-col">
          <div className="grid grid-cols-3 flex-shrink-0" style={{ borderBottom: "1px solid #1c1d22" }}>
            {[
              { label: "Revenue", value: "$84.2k", delta: "+12.4%" },
              { label: "Customers", value: "1,284", delta: "+8.1%" },
              { label: "Accuracy", value: "94.2%", delta: "+2.1%" },
            ].map((k, i) => (
              <motion.div key={k.label} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 + i * 0.08 }}
                className="px-3 py-3" style={{ borderRight: i < 2 ? "1px solid #1c1d22" : "none" }}>
                <p className="font-mono text-[8px] tracking-widest uppercase mb-1" style={{ color: "#ccc" }}>{k.label}</p>
                <p className="text-[15px] font-semibold leading-none mb-1" style={{ color: "#ededed" }}>{k.value}</p>
                <p className="font-mono text-[8px]" style={{ color: "#22c55e" }}>{k.delta}</p>
              </motion.div>
            ))}
          </div>
          <div className="px-4 py-3 flex-shrink-0" style={{ borderBottom: "1px solid #1c1d22" }}>
            <p className="font-mono text-[8px] tracking-widest uppercase mb-2.5" style={{ color: "#ccc" }}>Revenue vs Prediction</p>
            <div className="flex items-end gap-1" style={{ height: 72 }}>
              {bars.map((b, i) => (
                <div key={i} className="flex-1 flex gap-px items-end h-full">
                  <motion.div className="flex-1 rounded-[1px]" style={{ background: "#ededed", opacity: 0.12 }}
                    initial={{ height: "0%" }} animate={{ height: `${b.rev}%` }}
                    transition={{ delay: 0.4 + i * 0.06, duration: 0.5, ease: [0.34, 1.1, 0.64, 1] }} />
                  <motion.div className="flex-1 rounded-[1px]" style={{ background: "#fff", opacity: 0.5 }}
                    initial={{ height: "0%" }} animate={{ height: `${b.pred}%` }}
                    transition={{ delay: 0.5 + i * 0.06, duration: 0.5, ease: [0.34, 1.1, 0.64, 1] }} />
                </div>
              ))}
            </div>
            <div className="flex gap-1 mt-1">
              {bars.map(b => (
                <span key={b.label} className="flex-1 font-mono text-[7px] text-center" style={{ color: "#7a7a7a" }}>{b.label}</span>
              ))}
            </div>
          </div>
          <div className="flex-1 overflow-hidden">
            <div className="px-3 py-1.5 flex gap-2" style={{ borderBottom: "1px solid #0a0a0a" }}>
              {["Company", "Predicted", "Actual", "Acc."].map(h => (
                <span key={h} className="font-mono text-[7px] flex-1" style={{ color: "#7a7a7a" }}>{h}</span>
              ))}
            </div>
            {[
              ["Acme Corp", "$12,400", "$11,890", "96%"],
              ["TechFlow Ltd", "$8,200", "$8,450", "97%"],
              ["Bright Solutions", "$15,600", "$14,200", "91%"],
            ].map((row, i) => (
              <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 + i * 0.1 }}
                className="flex items-center gap-2 px-3 py-2" style={{ borderBottom: "1px solid #0a0a0a" }}>
                {row.map((cell, j) => (
                  <span key={j} className="font-mono text-[8px] flex-1" style={{ color: j === 0 ? "#999999" : j === 3 ? "#22c55e" : "#7a7a7a" }}>{cell}</span>
                ))}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function CSVAnalyzerMockup() {
  const cols = [
    { name: "user_id", type: "INTEGER", unique: "1,247", nullPct: "0.0%", barW: 95, note: "Unique per row" },
    { name: "category", type: "OBJECT", unique: "5", nullPct: "1.2%", barW: 42, note: "Top: Electronics (42%)" },
    { name: "revenue", type: "FLOAT", unique: "890", nullPct: "0.4%", barW: 72, note: "$12 – $4,892 range" },
    { name: "date", type: "DATETIME", unique: "365", nullPct: "0.0%", barW: 88, note: "Jan – Dec 2024" },
  ]
  return (
    <div className="flex flex-col h-full" style={{ background: "transparent" }}>
      <WindowChrome title="csv--analysis.pages.dev" />
      <div className="flex items-center justify-between px-4 py-2.5 flex-shrink-0" style={{ borderBottom: "1px solid #1c1d22", background: "#050505" }}>
        <span className="font-mono text-[10px] font-bold" style={{ color: "#ededed", letterSpacing: "0.1em" }}>CSV ANALYZER</span>
        <span className="font-mono text-[8px] px-2 py-1 rounded-[3px]" style={{ border: "1px solid #1c1d22", color: "#999" }}>↑ Upload New</span>
      </div>
      <div className="flex items-center gap-4 px-4 py-2.5 flex-shrink-0" style={{ borderBottom: "1px solid #1c1d22", background: "#030303" }}>
        <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "#22c55e" }} />
        <span className="font-mono text-[9px]" style={{ color: "#aaa" }}>sales_data_q4.csv</span>
        <span className="font-mono text-[8px]" style={{ color: "#7a7a7a" }}>1,247 rows · 8 cols</span>
        <span className="font-mono text-[8px] ml-auto" style={{ color: "#7a7a7a" }}>1.2s</span>
      </div>
      <div className="flex-1 overflow-hidden p-3 grid grid-cols-2 gap-2 content-start">
        {cols.map((col, i) => (
          <motion.div key={col.name} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.1 }}
            className="p-3 rounded-[4px]" style={{ border: "1px solid #1c1d22", background: "#030303" }}>
            <div className="flex items-baseline justify-between mb-2">
              <span className="font-mono text-[10px] font-medium" style={{ color: "#ededed" }}>{col.name}</span>
              <span className="font-mono text-[7px] px-1.5 py-0.5 rounded-[2px]" style={{ background: "#0f0f0f", color: "#999" }}>{col.type}</span>
            </div>
            <div className="flex gap-4 mb-2">
              <div>
                <p className="font-mono text-[7px] mb-0.5" style={{ color: "#7a7a7a" }}>unique</p>
                <p className="font-mono text-[9px]" style={{ color: "#bbb" }}>{col.unique}</p>
              </div>
              <div>
                <p className="font-mono text-[7px] mb-0.5" style={{ color: "#7a7a7a" }}>null %</p>
                <p className="font-mono text-[9px]" style={{ color: col.nullPct === "0.0%" ? "#7a7a7a" : "#f97316" }}>{col.nullPct}</p>
              </div>
            </div>
            <div className="h-1 w-full rounded-full mb-1.5" style={{ background: "#0a0a0a" }}>
              <motion.div className="h-1 rounded-full" initial={{ width: 0 }} animate={{ width: `${col.barW}%` }}
                transition={{ delay: 0.4 + i * 0.1, duration: 0.7 }} style={{ background: "#222" }} />
            </div>
            <p className="font-mono text-[7px] truncate" style={{ color: "#7a7a7a" }}>{col.note}</p>
          </motion.div>
        ))}
      </div>
      <div className="flex-shrink-0" style={{ borderTop: "1px solid #1c1d22" }}>
        <div className="px-4 py-1.5"><p className="font-mono text-[7px] tracking-widest uppercase" style={{ color: "#7a7a7a" }}>Sample Data</p></div>
        {[["1001", "Electronics", "$1,247", "2024-03-15"], ["1002", "Clothing", "$89", "2024-03-15"], ["1003", "Electronics", "$2,840", "2024-03-16"]].map((row, i) => (
          <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 + i * 0.08 }}
            className="flex px-4 py-1.5" style={{ borderTop: "1px solid #0a0a0a" }}>
            {row.map((cell, j) => (
              <span key={j} className="font-mono text-[8px] flex-1" style={{ color: j === 0 ? "#999999" : "#7a7a7a" }}>{cell}</span>
            ))}
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function FinanceAIMockup() {
  const R = 42, C = 2 * Math.PI * R
  const categories = [
    { label: "Housing", pct: 28, color: "#ededed", amount: "$1,840" },
    { label: "Food", pct: 22, color: "#aaa", amount: "$1,450" },
    { label: "Shopping", pct: 19, color: "#fff", amount: "$1,240" },
    { label: "Transport", pct: 15, color: "#bbb", amount: "$988" },
    { label: "Other", pct: 16, color: "#2a2a2a", amount: "$1,052" },
  ]
  let cum = 0
  const segs = categories.map(c => {
    const dash = (c.pct / 100) * C
    const offset = (cum / 100) * C
    cum += c.pct
    return { ...c, dash, offset }
  })
  const txns = [
    { name: "Netflix", cat: "Entertainment", amount: "-$15.99", pos: false, time: "1h ago" },
    { name: "Whole Foods", cat: "Groceries", amount: "-$87.42", pos: false, time: "3h ago" },
    { name: "Payroll", cat: "Income", amount: "+$4,500", pos: true, time: "Yesterday" },
    { name: "Uber", cat: "Transport", amount: "-$12.30", pos: false, time: "Yesterday" },
  ]
  return (
    <div className="flex flex-col h-full" style={{ background: "transparent" }}>
      <WindowChrome title="financial-ai.pages.dev" />
      <div className="flex items-center justify-between px-4 py-2.5 flex-shrink-0" style={{ borderBottom: "1px solid #1c1d22", background: "#050505" }}>
        <span className="font-mono text-[10px] font-bold" style={{ color: "#ededed", letterSpacing: "0.08em" }}>FinanceAI</span>
        <span className="font-mono text-[9px]" style={{ color: "#ccc" }}>Chase Checking ▾</span>
      </div>
      <div className="px-5 py-4 flex-shrink-0" style={{ borderBottom: "1px solid #1c1d22" }}>
        <p className="font-mono text-[8px] tracking-widest uppercase mb-1.5" style={{ color: "#ccc" }}>Total Balance</p>
        <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="text-[26px] font-semibold leading-none tracking-[-0.02em] mb-1.5"
          style={{ fontFamily: "var(--font-playfair)", color: "#ededed" }}>
          $12,847.43
        </motion.p>
        <p className="font-mono text-[9px]" style={{ color: "#22c55e" }}>+$2,400.00 this month</p>
      </div>
      <div className="flex flex-shrink-0" style={{ borderBottom: "1px solid #1c1d22" }}>
        <div className="w-[108px] flex-shrink-0 flex items-center justify-center p-3" style={{ borderRight: "1px solid #1c1d22" }}>
          <svg viewBox="0 0 110 110" className="w-full h-auto">
            {segs.map((s, i) => (
              <motion.circle key={i} cx="55" cy="55" r={R} fill="none" stroke={s.color} strokeWidth="11"
                strokeDasharray={`${s.dash} ${C - s.dash}`}
                strokeDashoffset={C * 0.25 - s.offset}
                initial={{ strokeDasharray: `0 ${C}` }}
                animate={{ strokeDasharray: `${s.dash} ${C - s.dash}` }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.55 }} />
            ))}
            <text x="55" y="51" textAnchor="middle" fontSize="10" fontWeight="600" fill="#ededed">$6.6k</text>
            <text x="55" y="64" textAnchor="middle" fontSize="7" fill="#7a7a7a">spent</text>
          </svg>
        </div>
        <div className="flex-1 flex flex-col justify-center py-2">
          {categories.map((c, i) => (
            <motion.div key={c.label} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + i * 0.07 }}
              className="flex items-center gap-2 px-3 py-1">
              <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: c.color }} />
              <span className="font-mono text-[8px] flex-1" style={{ color: "#999" }}>{c.label}</span>
              <span className="font-mono text-[8px]" style={{ color: "#7a7a7a" }}>{c.pct}%</span>
              <span className="font-mono text-[8px]" style={{ color: "#ccc" }}>{c.amount}</span>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-hidden">
        <div className="px-4 py-1.5"><p className="font-mono text-[7px] tracking-widest uppercase" style={{ color: "#7a7a7a" }}>Recent Transactions</p></div>
        {txns.map((t, i) => (
          <motion.div key={t.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 + i * 0.08 }}
            className="flex items-center justify-between px-4 py-2" style={{ borderTop: "1px solid #0a0a0a" }}>
            <div>
              <p className="font-mono text-[9px]" style={{ color: "#bbb" }}>{t.name}</p>
              <p className="font-mono text-[7px]" style={{ color: "#7a7a7a" }}>{t.cat} · {t.time}</p>
            </div>
            <p className="font-mono text-[9px] font-medium" style={{ color: t.pos ? "#22c55e" : "#7a7a7a" }}>{t.amount}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function CreditScoringMockup() {
  const pd = 0.34
  const R = 34, ARC = Math.PI * R
  const drivers = [
    { name: "EXT_SOURCE_2", w: 82, up: false, val: "-0.184" },
    { name: "DAYS_EMPLOYED", w: 61, up: true, val: "+0.132" },
    { name: "CREDIT / INCOME", w: 48, up: true, val: "+0.097" },
    { name: "PAYMENT_HIST_12M", w: 37, up: false, val: "-0.071" },
  ]
  const decisions = [
    { id: "APP-40192", pd: "0.11", band: "Approve", tone: "#22c55e" },
    { id: "APP-40193", pd: "0.34", band: "Review", tone: "#f97316" },
    { id: "APP-40194", pd: "0.72", band: "Decline", tone: "#7a7a7a" },
  ]
  return (
    <div className="flex flex-col h-full" style={{ background: "transparent" }}>
      <WindowChrome title="credit-scoring-ml.pages.dev" />
      <div className="flex items-center justify-between px-4 py-2.5 flex-shrink-0" style={{ borderBottom: "1px solid #1c1d22", background: "#050505" }}>
        <span className="font-mono text-[10px] font-bold" style={{ color: "#ededed", letterSpacing: "0.1em" }}>CREDIT SCORING ML</span>
        <span className="font-mono text-[8px] px-2 py-1 rounded-[3px]" style={{ border: "1px solid #1c1d22", color: "#999" }}>hybrid · xgb+lstm</span>
      </div>

      {/* Score gauge + decision */}
      <div className="flex flex-shrink-0" style={{ borderBottom: "1px solid #1c1d22" }}>
        <div className="w-[132px] flex-shrink-0 flex items-center justify-center px-4 py-3" style={{ borderRight: "1px solid #1c1d22" }}>
          <svg viewBox="0 0 100 60" className="w-full h-auto">
            <path d="M 16 46 A 34 34 0 0 1 84 46" fill="none" stroke="#141414" strokeWidth="8" strokeLinecap="round" />
            <motion.path d="M 16 46 A 34 34 0 0 1 84 46" fill="none" stroke="#f97316" strokeWidth="8" strokeLinecap="round"
              initial={{ strokeDasharray: `0 ${ARC}` }}
              animate={{ strokeDasharray: `${pd * ARC} ${ARC}` }}
              transition={{ delay: 0.3, duration: 0.8, ease: [0.25, 1, 0.5, 1] }} />
            <text x="50" y="42" textAnchor="middle" fontSize="15" fontWeight="600" fill="#ededed">0.34</text>
            <text x="50" y="55" textAnchor="middle" fontSize="6.5" fill="#7a7a7a">DEFAULT PROB.</text>
          </svg>
        </div>
        <div className="flex-1 flex flex-col justify-center px-4 py-3 gap-2">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[9px]" style={{ color: "#999" }}>APP-40193</span>
            <span className="font-mono text-[8px] px-1.5 py-0.5 rounded-[2px]" style={{ border: "1px solid #f97316", color: "#f97316" }}>REVIEW</span>
          </div>
          <p className="font-mono text-[8px]" style={{ color: "#7a7a7a" }}>above approve cut-off 0.18 · below decline 0.55</p>
          <div className="relative h-1.5 w-full rounded-full mt-0.5" style={{ background: "#0f0f0f" }}>
            <div className="absolute inset-y-0 left-0 rounded-l-full" style={{ width: "18%", background: "#1a2e1f" }} />
            <div className="absolute inset-y-0 rounded-r-full" style={{ left: "55%", right: 0, background: "#241414" }} />
            <motion.div className="absolute -top-0.5 w-0.5 h-2.5 rounded-full" style={{ background: "#fff" }}
              initial={{ left: "0%" }} animate={{ left: `${pd * 100}%` }} transition={{ delay: 0.5, duration: 0.7 }} />
          </div>
        </div>
      </div>

      {/* SHAP-style drivers */}
      <div className="px-4 py-3 flex-shrink-0" style={{ borderBottom: "1px solid #1c1d22" }}>
        <p className="font-mono text-[8px] tracking-widest uppercase mb-2.5" style={{ color: "#ccc" }}>Top Risk Drivers · SHAP</p>
        <div className="space-y-2">
          {drivers.map((d, i) => (
            <div key={d.name} className="flex items-center gap-2">
              <span className="font-mono text-[8px] w-[104px] flex-shrink-0 truncate" style={{ color: "#999" }}>{d.name}</span>
              <div className="flex-1 h-1 rounded-full" style={{ background: "#0a0a0a" }}>
                <motion.div className="h-1 rounded-full" style={{ background: d.up ? "#f97316" : "#22c55e", opacity: 0.55 }}
                  initial={{ width: 0 }} animate={{ width: `${d.w}%` }}
                  transition={{ delay: 0.5 + i * 0.08, duration: 0.6 }} />
              </div>
              <span className="font-mono text-[8px] w-[38px] text-right flex-shrink-0" style={{ color: d.up ? "#f97316" : "#22c55e" }}>{d.val}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Model health */}
      <div className="grid grid-cols-3 flex-shrink-0" style={{ borderBottom: "1px solid #1c1d22" }}>
        {[
          { label: "Test AUC", value: "0.665" },
          { label: "PSI drift", value: "0.04" },
          { label: "Fairness gap", value: "0.062" },
        ].map((k, i) => (
          <motion.div key={k.label} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 + i * 0.08 }}
            className="px-3 py-2.5" style={{ borderRight: i < 2 ? "1px solid #1c1d22" : "none" }}>
            <p className="font-mono text-[7px] tracking-widest uppercase mb-1" style={{ color: "#ccc" }}>{k.label}</p>
            <p className="font-mono text-[12px] leading-none" style={{ color: "#ededed" }}>{k.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Decision queue */}
      <div className="flex-1 overflow-hidden">
        <div className="px-4 py-1.5 flex gap-2" style={{ borderBottom: "1px solid #0a0a0a" }}>
          {["Application", "PD", "Decision"].map(h => (
            <span key={h} className="font-mono text-[7px] flex-1" style={{ color: "#7a7a7a" }}>{h}</span>
          ))}
        </div>
        {decisions.map((d, i) => (
          <motion.div key={d.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 + i * 0.09 }}
            className="flex items-center gap-2 px-4 py-2" style={{ borderBottom: "1px solid #0a0a0a" }}>
            <span className="font-mono text-[8px] flex-1" style={{ color: "#999999" }}>{d.id}</span>
            <span className="font-mono text-[8px] flex-1" style={{ color: "#7a7a7a" }}>{d.pd}</span>
            <span className="font-mono text-[8px] flex-1" style={{ color: d.tone }}>{d.band}</span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

// ─── About Section ───────────────────────────────────────────────────────────
const LEFT_GROUPS = ["AI and ML", "Backend and data", "Automation"]
const RIGHT_GROUPS = ["Design", "Cloud and tools"]

const roles = [
  {
    title: "AI Software Engineer",
    org: "Agility",
    when: "Jun 2026 – Present",
    body: "Engineering is the main work now, on client projects under NDA: a RAG system on AWS that answers from insurance documents with page and line citations, a client-operations platform with a knowledge base, and a Flutter mobile app with its Node.js API, and I design the interfaces for them.",
  },
  {
    title: "Freelance AI Engineer and Designer",
    org: "Independent",
    when: "2025 – Present",
    body: "Running my own practice: websites, product interfaces and AI systems for professional clients in law, hospitality, education and insurance, from first design to production. Client names are withheld.",
  },
  {
    title: "Marketing & Sales Associate",
    org: "Agility",
    when: "Mar – Jun 2026",
    body: "Built the automation for email, content, YouTube asset production and outreach in Python, n8n and make.com, and ran structured B2B platform research and competitive analysis for global positioning.",
  },
]

const ragSteps = [
  { k: "Ingest", d: "PDFs and spreadsheets come in. When a page has no text layer, OCR takes over so nothing is silently skipped.", out: "scan  policy.pdf  ->  pages read, OCR fallback where needed" },
  { k: "Chunk", d: "Token-based chunks that remember the page and line they started on, so a source can always be pointed to.", out: "chunk 17  ->  p.12, l.4 to l.19" },
  { k: "Embed", d: "An embedding model runs inside the Lambda container. Vectors are stored in S3, with no third-party call per chunk.", out: "embed  chunk 17  ->  vector in S3" },
  { k: "Retrieve", d: "Vector search finds the likely chunks. Retrieval runs as its own containerised Lambda, so it scales apart from the chat.", out: "query  ->  top matching chunks, ranked" },
  { k: "Cite", d: "Models on Amazon Bedrock answer from those chunks only. Every value links to its page and line, and all locations are listed when a value repeats.", out: "answer  ->  value [p.3, l.8] [p.41, l.2]" },
]

// Interactive: how a question gets answered. Fills the About column and shows the system, not just the skill names.
function RagExplorer() {
  const [on, setOn] = useState(4)
  const st = ragSteps[on]
  return (
    <div style={{ border: "1px solid #1c1d22", borderRadius: 3, background: "#050505" }}>
      <div className="px-5 pt-5">
        <p className="text-xs font-medium mb-1" style={{ color: "#ccc" }}>How a question gets answered</p>
        <p className="text-xs" style={{ color: "#999" }}>The RAG system I work on, one step at a time. Select a step.</p>
      </div>
      <div className="flex mt-4 px-5" role="group" aria-label="RAG pipeline steps">
        {ragSteps.map((x, i) => (
          <button key={x.k} type="button" aria-pressed={on === i} onClick={() => setOn(i)}
            className="flex-1 text-left pb-3 pt-1 cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-white"
            style={{ borderBottom: `2px solid ${on === i ? "#fff" : i < on ? "#555" : "#1c1d22"}`, color: on === i ? "#fff" : "#999" }}>
            <span className="block font-mono text-[10px] mb-0.5">0{i + 1}</span>
            <span className="block text-[12px]">{x.k}</span>
          </button>
        ))}
      </div>
      <div className="px-5 py-5" style={{ minHeight: 178 }}>
        <p className="text-[13px] leading-[1.7] mb-4" style={{ color: "#bbb" }}>{st.d}</p>
        <p className="font-mono text-[11px] leading-[1.6] px-3 py-2.5" style={{ background: "#000", border: "1px solid #1c1d22", color: "#ccc", borderRadius: 2 }}>
          <span style={{ color: "#f97316" }}>&gt; </span>{st.out}
        </p>
        <p className="text-[11px] mt-2" style={{ color: "#999" }}>Illustrative output.</p>
      </div>
    </div>
  )
}

export function AboutSection() {
  const stack = [
    { name: "Python", Icon: SiPython },
    { name: "TypeScript", Icon: SiTypescript },
    { name: "FastAPI", Icon: SiFastapi },
    { name: "React", Icon: SiReact },
    { name: "Next.js", Icon: SiNextdotjs },
    { name: "Node.js", Icon: SiNodedotjs },
    { name: "PostgreSQL", Icon: SiPostgresql },
    { name: "Flutter", Icon: SiFlutter },
    { name: "PyTorch", Icon: SiPytorch },
    { name: "scikit-learn", Icon: SiScikitlearn },
    { name: "Docker", Icon: SiDocker },
    { name: "Cloudflare", Icon: SiCloudflare },
  ]
  // Levels are judged against shipped work: production systems score highest.
  const skills = [
    { name: "Python", pct: 92 },
    { name: "RAG and retrieval (citations, BM25, pgvector)", pct: 88 },
    { name: "FastAPI and backends", pct: 86 },
    { name: "TypeScript, React and Next.js", pct: 84 },
    { name: "SQL and PostgreSQL", pct: 84 },
    { name: "Machine learning (XGBoost, PyTorch)", pct: 80 },
    { name: "Automation (make.com, n8n, Apps Script)", pct: 82 },
    { name: "AWS (Lambda, S3, Bedrock)", pct: 76 },
    { name: "Flutter and mobile", pct: 72 },
    { name: "UI/UX and web design (Figma to code)", pct: 86 },
    { name: "Docker and CI", pct: 70 },
  ]
  const edu = [
    { title: "Computer Science Engineering (AI-ML)", sub: "New L J Institute of Engineering & Technology · Ahmedabad", meta: "B.E.", year: "2023 – Present" },
    { title: "Engineering Plus: Python & Data Science", sub: "New LJ Institute · Certified", meta: "Completed", year: "2024" },
  ]
  const interests = ["Problem Solving", "Data Analysis", "Karate · Black Belt", "Japanese", "AI & ML"]
  const groups = [
    { title: "AI and ML", items: ["RAG", "Embeddings", "pgvector", "BM25", "Citations and grounding", "XGBoost", "LSTM", "SHAP", "Model calibration", "Fairness auditing", "Drift monitoring (PSI)", "Model governance"] },
    { title: "Backend and data", items: ["Node.js and Express", "Supabase", "Stripe", "Razorpay", "Plaid API", "Brevo", "API auth and rate limiting", "Pandas"] },
    { title: "Cloud and tools", items: ["AWS Lambda", "S3", "Bedrock", "CloudWatch", "Cloudflare", "Vercel", "Render", "GitHub Actions", "Tailwind CSS"] },
    { title: "Design", items: ["UI/UX design", "Figma", "Design systems", "Typography and layout", "Responsive and accessible UI", "Motion", "SEO-ready websites"] },
    { title: "Automation", items: ["make.com", "n8n", "Apps Script (Gmail and Sheets)", "LinkedIn content pipelines"] },
  ]

  return (
    <section id="about" className="max-w-[1200px] mx-auto px-8 py-28 scroll-mt-14">
      <div className="grid grid-cols-1 lg:grid-cols-[58fr_42fr] gap-16 lg:gap-24">

        {/* Left : bio + stack + skill bars */}
        <div>
          <FadeUp>
            <p className="text-xs font-medium mb-8" style={{ color: "#ccc" }}>About</p>
          </FadeUp>

          {/* Pull quote */}
          <FadeUp delay={0.04}>
            <p
              className="text-[clamp(17px,2vw,22px)] leading-[1.5] mb-7 pl-5"
              style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic", color: "#ededed", borderLeft: "2px solid #f97316" }}
            >
              I build AI systems that work in production.
            </p>
          </FadeUp>

          <FadeUp delay={0.08}>
            <p className="text-[15px] leading-[1.85] mb-12" style={{ color: "#bbb", maxWidth: 520 }}>
              Entrepreneur and freelancer in Ahmedabad with years of hands-on experience, and AI Software
              Engineer at Agility. I have worked with professional clients across law, hospitality, education
              and insurance: RAG systems on AWS where every answer cites its source page and line, the Next.js,
              FastAPI, Node.js and Flutter products around them, and the interfaces, which I design myself from
              Figma to shipped code. I started in marketing and sales, which is why I ask what an answer has to
              prove before I write the first query. Client work is under NDA; walkthroughs on request.
            </p>
          </FadeUp>

          {/* Tech Stack : 3-col, larger cards */}
          <FadeUp delay={0.1}>
            <p className="text-xs font-medium mb-4" style={{ color: "#ccc" }}>Stack</p>
            <div className="grid grid-cols-3 gap-2 mb-10">
              {stack.map(({ name, Icon }, i) => (
                <motion.div
                  key={name}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.12 + i * 0.06 }}
                  whileHover={{ y: -3 }}
                  className="flex flex-col items-center gap-2.5 py-5 rounded-lg cursor-default"
                  style={{ border: "1px solid #1c1d22", background: "transparent" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "#2e2e2e" }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "#1c1d22" }}
                >
                  <Icon className="w-6 h-6" style={{ color: "#bbb" }} />
                  <span className="text-xs" style={{ color: "#ccc" }}>{name}</span>
                </motion.div>
              ))}
            </div>
          </FadeUp>

          {/* Skill proficiency bars */}
          <FadeUp delay={0.14}>
            <p className="text-xs font-medium mb-5" style={{ color: "#ccc" }}>Proficiency</p>
            <div className="space-y-4">
              {skills.map((s, i) => (
                <motion.div
                  key={s.name}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.18 + i * 0.06 }}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs" style={{ color: "#999" }}>{s.name}</span>
                    <span className="text-xs" style={{ color: "#7a7a7a" }}>{s.pct}%</span>
                  </div>
                  <div className="h-px w-full" style={{ background: "#0f0f0f" }}>
                    <motion.div
                      className="h-px"
                      style={{ background: "#333" }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${s.pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: 0.25 + i * 0.09, ease: [0.25, 1, 0.5, 1] }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </FadeUp>

          {/* Grouped tools */}
          {groups.filter(g => LEFT_GROUPS.includes(g.title)).map((g, gi) => (
            <FadeUp key={g.title} delay={0.18 + gi * 0.03}>
              <p className="text-xs font-medium mt-10 mb-4" style={{ color: "#ccc" }}>{g.title}</p>
              <div className="flex flex-wrap gap-2">
                {g.items.map(item => (
                  <span key={item} className="text-xs px-3 py-1.5"
                    style={{ border: "1px solid #1c1d22", color: "#bbb", borderRadius: 3, background: "#050505" }}>
                    {item}
                  </span>
                ))}
              </div>
            </FadeUp>
          ))}
        </div>

        {/* Right : education, experience, interests, resume */}
        <div className="flex flex-col gap-8">
          <FadeUp delay={0.1}>
            <p className="text-xs font-medium mb-5" style={{ color: "#bbb" }}>Education</p>
            <div style={{ borderTop: "1px solid #181818" }}>
              {edu.map((e, i) => (
                <motion.div key={i}
                  className="group py-5 flex items-start justify-between gap-6 cursor-default transition-all duration-200"
                  style={{ borderBottom: "1px solid #181818" }}
                  whileHover={{ x: 6 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-[14px] font-medium mb-1 leading-snug transition-colors duration-200 group-hover:text-white"
                      style={{ color: "#e0e0e0" }}>{e.title}</p>
                    <p className="text-xs" style={{ color: "#999" }}>{e.sub}</p>
                    {e.meta && (
                      <span className="inline-block text-xs mt-2 px-2 py-0.5"
                        style={{ color: "#fff", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 2, background: "rgba(255,255,255,0.03)" }}>
                        {e.meta}
                      </span>
                    )}
                  </div>
                  <p className="text-xs flex-shrink-0 pt-0.5" style={{ color: "#999" }}>{e.year}</p>
                </motion.div>
              ))}
            </div>
          </FadeUp>

          <FadeUp delay={0.14}>
            <p className="text-xs font-medium mb-5" style={{ color: "#bbb" }}>Experience</p>
            {roles.map((r, ri) => (
              <motion.div key={r.title}
                className="group relative py-5 cursor-default overflow-hidden"
                style={{ borderTop: ri === 0 ? "1px solid #181818" : "none", borderBottom: "1px solid #181818" }}
                whileHover={{ x: 6 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
              >
                <motion.div
                  className="absolute left-0 inset-y-0"
                  initial={{ scaleY: 0 }}
                  whileHover={{ scaleY: 1 }}
                  transition={{ duration: 0.22 }}
                  style={{ width: 2, background: "#fff", transformOrigin: "top", borderRadius: 1 }}
                />
                <div className="mb-3">
                  <p className="text-[14px] font-medium mb-1 transition-colors duration-200 group-hover:text-white"
                    style={{ color: "#e0e0e0" }}>{r.title}</p>
                  <div className="flex items-center gap-2">
                    <p className="text-xs" style={{ color: "#999" }}>{r.when}</p>
                    <span className="text-xs px-1.5 py-0.5"
                      style={{ color: "#fff", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 2, background: "rgba(255,255,255,0.03)" }}>
                      {r.org}
                    </span>
                  </div>
                </div>
                <p className="text-[13px] leading-relaxed" style={{ color: "#bbb" }}>{r.body}</p>
              </motion.div>
            ))}
          </FadeUp>

          <FadeUp delay={0.18}>
            <p className="text-xs font-medium mb-4" style={{ color: "#bbb" }}>Interests</p>
            <div className="flex flex-wrap gap-2">
              {interests.map(item => (
                <span key={item} className="text-xs px-3 py-1.5"
                  style={{ border: "1px solid #1c1d22", color: "#bbb", borderRadius: 3, background: "#050505" }}>
                  {item}
                </span>
              ))}
            </div>
          </FadeUp>

          <FadeUp delay={0.22}>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-[12px] font-medium transition-colors hover:bg-[#e8e8e8]"
              style={{ background: "#fff", color: "#000", borderRadius: 3 }}>
              ↓ Download Resume
            </a>
          </FadeUp>

          <FadeUp delay={0.26}>
            <RagExplorer />
          </FadeUp>

          {RIGHT_GROUPS.map(t => groups.find(g => g.title === t)!).map((g, gi) => (
            <FadeUp key={g.title} delay={0.1 + gi * 0.04}>
              <p className="text-xs font-medium mb-4" style={{ color: "#ccc" }}>{g.title}</p>
              <div className="flex flex-wrap gap-2">
                {g.items.map(item => (
                  <span key={item} className="text-xs px-3 py-1.5"
                    style={{ border: "1px solid #1c1d22", color: "#bbb", borderRadius: 3, background: "#050505" }}>
                    {item}
                  </span>
                ))}
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Capability Section ───────────────────────────────────────────────────────
export function CapabilitySection() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  const bars = [28, 45, 36, 62, 51, 78, 94]
  const months = ["O", "N", "D", "J", "F", "M", "A"]
  const BAR_H = 128

  // Neural net node positions in a 300×220 viewBox
  const inNodes  = [{ x: 36,  y: 44  }, { x: 36,  y: 110 }, { x: 36,  y: 176 }]
  const hidNodes = [{ x: 150, y: 28  }, { x: 150, y: 84  }, { x: 150, y: 136 }, { x: 150, y: 192 }]
  const outNodes = [{ x: 264, y: 76  }, { x: 264, y: 144 }]

  const stackLayers = [
    { label: "Interface",  sub: "React · TypeScript · Tailwind" },
    { label: "API Layer",  sub: "Python · FastAPI · Auth"       },
    { label: "Database",   sub: "PostgreSQL · Redis"            },
    { label: "Infra",      sub: "Cloudflare · VPS · CI/CD"      },
  ]

  return (
    <section ref={ref}>
      <div className="grid grid-cols-1 lg:grid-cols-3" style={{ minHeight: "72vh" }}>

        {/* ── Col 1: Revenue bar chart ──────────────────── */}
        <div className="flex flex-col px-10 pt-14 pb-10"
          style={{ borderRight: "1px solid #1c1d22" }}>
          <div className="flex-1 flex flex-col justify-end">
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="text-xs font-medium tracking-widest mb-2"
                  style={{ color: "#7a7a7a" }}>Revenue YTD</p>
                <p className="text-[36px] leading-none tracking-[-0.03em]"
                  style={{ fontFamily: "var(--font-playfair)", color: "#ededed" }}>
                  $84.2k
                </p>
              </div>
              <motion.span
                initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ delay: 0.5 }}
                className="text-xs px-2.5 py-1 rounded-full self-end mb-0.5"
                style={{ border: "1px solid #1a3828", color: "#22c55e", background: "#0a180f" }}>
                ↑ 12.4%
              </motion.span>
            </div>
            <div className="flex items-end gap-1.5" style={{ height: BAR_H }}>
              {bars.map((h, i) => (
                <div key={i} className="flex-1 flex flex-col justify-end" style={{ height: "100%" }}>
                  <motion.div
                    className="w-full rounded-t-[2px]"
                    style={{ background: i === bars.length - 1 ? "#ededed" : "#141414" }}
                    initial={{ height: "0px" }}
                    animate={inView ? { height: `${Math.round((h / 100) * BAR_H)}px` } : { height: "0px" }}
                    transition={{ delay: 0.12 + i * 0.08, duration: 0.7, ease: [0.34, 1.1, 0.64, 1] }}
                  />
                </div>
              ))}
            </div>
            <div className="flex gap-1.5 mt-2">
              {months.map((m, i) => (
                <span key={i} className="flex-1 text-xs text-center"
                  style={{ color: "#7a7a7a" }}>{m}</span>
              ))}
            </div>
          </div>
          <div className="mt-10 pt-7" style={{ borderTop: "1px solid #1c1d22" }}>
            <h2 className="text-[20px] leading-snug tracking-[-0.02em] mb-2"
              style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic", fontWeight: 400, color: "#ededed" }}>
              Data Analysis
            </h2>
            <p className="text-[12px] leading-relaxed" style={{ color: "#999" }}>
              Raw inputs turned into revenue-visible decisions.
            </p>
          </div>
        </div>

        {/* ── Col 2: Neural network SVG ─────────────────── */}
        <div className="flex flex-col px-10 pt-14 pb-10"
          style={{ borderRight: "1px solid #1c1d22" }}>
          <div className="flex-1 flex items-center justify-center">
            <svg viewBox="0 0 300 220" className="w-full max-w-[260px]">
              {/* Base connections : input → hidden */}
              {inNodes.map((a, ai) =>
                hidNodes.map((b, bi) => (
                  <motion.line key={`ih-${ai}-${bi}`}
                    x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                    stroke="#141414" strokeWidth="1"
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ delay: 0.2 + ai * 0.04 + bi * 0.02 }}
                  />
                ))
              )}
              {/* Base connections : hidden → output */}
              {hidNodes.map((a, ai) =>
                outNodes.map((b, bi) => (
                  <motion.line key={`ho-${ai}-${bi}`}
                    x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                    stroke="#141414" strokeWidth="1"
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ delay: 0.45 + ai * 0.04 + bi * 0.02 }}
                  />
                ))
              )}
              {/* Amber highlight path through the network */}
              <motion.line x1={36} y1={110} x2={150} y2={84}
                stroke="rgba(255,255,255,0.5)" strokeWidth="1.5"
                initial={{ opacity: 0 }} animate={inView ? { opacity: 0.5 } : { opacity: 0 }}
                transition={{ delay: 0.85 }} />
              <motion.line x1={150} y1={84} x2={264} y2={76}
                stroke="rgba(255,255,255,0.5)" strokeWidth="1.5"
                initial={{ opacity: 0 }} animate={inView ? { opacity: 0.5 } : { opacity: 0 }}
                transition={{ delay: 0.95 }} />
              {/* Input nodes */}
              {inNodes.map((n, i) => (
                <motion.circle key={`in-${i}`} cx={n.x} cy={n.y} r={8}
                  fill="#060606" stroke="#1c1d22" strokeWidth="1.5"
                  initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ delay: 0.1 + i * 0.1 }}
                />
              ))}
              {/* Hidden nodes */}
              {hidNodes.map((n, i) => (
                <motion.circle key={`hn-${i}`} cx={n.x} cy={n.y} r={8}
                  fill="#060606" stroke="#2a2a2a" strokeWidth="1.5"
                  initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ delay: 0.35 + i * 0.1 }}
                />
              ))}
              {/* Output nodes : amber accent */}
              {outNodes.map((n, i) => (
                <motion.circle key={`on-${i}`} cx={n.x} cy={n.y} r={10}
                  fill="#060606" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5"
                  initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ delay: 0.72 + i * 0.15 }}
                />
              ))}
              {/* Node labels */}
              {inNodes.map((n, i) => (
                <text key={`il-${i}`} x={n.x} y={n.y + 4} textAnchor="middle"
                  fontSize="6" fill="#7a7a7a" fontFamily="monospace">x{i + 1}</text>
              ))}
              {outNodes.map((n, i) => (
                <text key={`ol-${i}`} x={n.x} y={n.y + 4} textAnchor="middle"
                  fontSize="6" fill="rgba(255,255,255,0.5)" fontFamily="monospace">y{i + 1}</text>
              ))}
            </svg>
          </div>
          <div className="pt-7" style={{ borderTop: "1px solid #1c1d22" }}>
            <h2 className="text-[20px] leading-snug tracking-[-0.02em] mb-2"
              style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic", fontWeight: 400, color: "#ededed" }}>
              Machine Learning
            </h2>
            <p className="text-[12px] leading-relaxed" style={{ color: "#999" }}>
              Models trained on your data, deployed on your stack.
            </p>
          </div>
        </div>

        {/* ── Col 3: Tech stack layers ──────────────────── */}
        <div className="flex flex-col px-10 pt-14 pb-10">
          <div className="flex-1 flex flex-col justify-center gap-2.5">
            {stackLayers.map((layer, i) => (
              <motion.div key={layer.label}
                initial={{ opacity: 0, x: 18 }}
                animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 18 }}
                transition={{ delay: 0.1 + i * 0.13, duration: 0.55, ease: [0.25, 1, 0.5, 1] }}
                className="flex items-center justify-between px-4 py-3.5 rounded-lg"
                style={{ border: "1px solid #141414", background: "#050505" }}>
                <div>
                  <p className="text-xs font-medium mb-0.5"
                    style={{ color: "#aaa" }}>{layer.label}</p>
                  <p className="text-xs"
                    style={{ color: "#7a7a7a" }}>{layer.sub}</p>
                </div>
                <motion.div
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ background: "#22c55e" }}
                  animate={{ opacity: [1, 0.15, 1] }}
                  transition={{ duration: 2.2 + i * 0.45, repeat: Infinity, delay: i * 0.5 }}
                />
              </motion.div>
            ))}
          </div>
          <div className="pt-7" style={{ borderTop: "1px solid #1c1d22" }}>
            <h2 className="text-[20px] leading-snug tracking-[-0.02em] mb-2"
              style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic", fontWeight: 400, color: "#ededed" }}>
              Full-Stack Build
            </h2>
            <p className="text-[12px] leading-relaxed" style={{ color: "#999" }}>
              Frontend to database. Every layer owned and shipped.
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}

// ─── Credentials Section ──────────────────────────────────────────────────────
export function CredentialsSection() {
  return (
    <section className="max-w-[1200px] mx-auto px-8 py-28">
      <div className="mb-16">
        <Reveal>
          <h2 className="text-[clamp(36px,5vw,52px)] leading-[1] tracking-[-0.025em]"
            style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic", fontWeight: 400 }}>
            Credentials
          </h2>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* ISRO hackathon : participation */}
        <FadeUp>
          <a href="/isro-antariksh-hackathon-2026.pdf" target="_blank" rel="noopener noreferrer"
            className="group flex flex-col rounded-xl p-8 h-full transition-all duration-300"
            style={{ border: "1px solid #1c1d22", background: "transparent" }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "#2e2e2e" }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "#1c1d22" }}>
            <div className="flex-1 flex items-center justify-center py-12 rounded-lg mb-8"
              style={{ background: "#030303", border: "1px solid #1c1d22" }}>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ border: "1px solid #f97316" }}>
                  <Rocket className="w-[18px] h-[18px]" style={{ color: "#fff" }} />
                </div>
                <p className="text-xs font-medium mb-3" style={{ color: "#ccc" }}>Certificate of Participation</p>
                <p className="text-[15px] font-medium" style={{ fontFamily: "var(--font-playfair)", color: "#ededed" }}>Bharatiya Antariksh</p>
                <p className="text-xs mt-1.5" style={{ color: "#bbb" }}>Hackathon 2026</p>
              </div>
            </div>
            <p className="text-[15px] mb-1" style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic", color: "#ededed" }}>Bharatiya Antariksh Hackathon 2026</p>
            <p className="text-xs mb-1" style={{ color: "#999" }}>ISRO · powered by Hack2skill · Idea submission</p>
            <p className="text-xs mb-5" style={{ color: "#7a7a7a" }}>ID 2026H2S06BAH-P05765</p>
            <span className="text-xs transition-colors group-hover:text-[#ededed]" style={{ color: "#ccc" }}>View Certificate ↗</span>
          </a>
        </FadeUp>

        {/* Certificate */}
        <FadeUp delay={0.08}>
          <a href="/certificate.pdf" target="_blank" rel="noopener noreferrer"
            className="group flex flex-col rounded-xl p-8 h-full transition-all duration-300"
            style={{ border: "1px solid #1c1d22", background: "transparent" }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "#2e2e2e" }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "#1c1d22" }}>
            <div className="flex-1 flex items-center justify-center py-12 rounded-lg mb-8"
              style={{ background: "#030303", border: "1px solid #1c1d22" }}>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ border: "1px solid #f97316" }}>
                  <span className="text-[18px]" style={{ color: "#fff" }}>✓</span>
                </div>
                <p className="text-xs font-medium mb-3" style={{ color: "#ccc" }}>Certificate of Completion</p>
                <p className="text-[15px] font-medium" style={{ fontFamily: "var(--font-playfair)", color: "#ededed" }}>Engineering Plus</p>
                <p className="text-xs mt-1.5" style={{ color: "#bbb" }}>Python &amp; Data Science</p>
              </div>
            </div>
            <p className="text-[15px] mb-1" style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic", color: "#ededed" }}>Engineering Plus: Python &amp; Data Science</p>
            <p className="text-xs mb-5" style={{ color: "#999" }}>New LJ Institute of Engineering &amp; Technology · 2024</p>
            <span className="text-xs transition-colors group-hover:text-[#ededed]" style={{ color: "#ccc" }}>View Certificate ↗</span>
          </a>
        </FadeUp>

        {/* Resume */}
        <FadeUp delay={0.16}>
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer"
            className="group flex flex-col rounded-xl p-8 h-full transition-all duration-300"
            style={{ border: "1px solid #1c1d22", background: "transparent" }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "#2e2e2e" }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "#1c1d22" }}>
            <div className="flex-1 rounded-lg mb-8 p-6 space-y-3"
              style={{ background: "#030303", border: "1px solid #1c1d22" }}>
              <div className="space-y-2 mb-4">
                <div className="h-2.5 rounded w-2/5" style={{ background: "#1c1d22" }} />
                <div className="h-1.5 rounded w-1/3" style={{ background: "#141414" }} />
              </div>
              {[["w-[88%]","#111"], ["w-[72%]","#0d0d0d"], ["w-[80%]","#111"], ["w-[65%]","#0d0d0d"], ["w-[85%]","#111"]].map(([w, bg], i) => (
                <div key={i} className={`h-1.5 rounded ${w}`} style={{ background: bg }} />
              ))}
              <div className="pt-2 space-y-2">
                {[["w-[60%]","#0a0a0a"], ["w-[70%]","#0a0a0a"], ["w-[55%]","#0a0a0a"]].map(([w, bg], i) => (
                  <div key={i} className={`h-1.5 rounded ${w}`} style={{ background: bg }} />
                ))}
              </div>
            </div>
            <p className="text-[15px] mb-1" style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic", color: "#ededed" }}>Kanishk Pansari: Résumé</p>
            <p className="text-xs mb-5" style={{ color: "#999" }}>AI Engineer · 2026</p>
            <span className="text-xs transition-colors group-hover:text-[#ededed]" style={{ color: "#ccc" }}>Download PDF ↓</span>
          </a>
        </FadeUp>
      </div>
    </section>
  )
}

// ─── Design work (client names deliberately omitted) ─────────────────────────
const SPAN = { 2: "md:col-span-2", 3: "md:col-span-3", 4: "md:col-span-4" } as const
const designWork: { src: string; alt: string; title: string; role: string; tags: string[]; note: string; span: keyof typeof SPAN }[] = [
  { span: 3, src: "/design-work/wellness.jpg", alt: "Marketing site for a meditation app: dark night-sky hero with product cards", title: "Meditation app marketing site", role: "Design and front-end", tags: ["Next.js", "Tailwind CSS", "Motion"], note: "Product story, pricing and a schools page. A dark hero that resolves into a light reading surface." },
  { span: 3, src: "/design-work/law.jpg", alt: "Law firm website: editorial serif headline on a warm off-white page", title: "Law firm website", role: "Design and front-end", tags: ["Static site", "SEO"], note: "Six pages, a compliance disclaimer gate, partner profiles and an enquiry flow. Serif-led and quiet." },
  { span: 2, src: "/design-work/resort.jpg", alt: "Resort website: oversized serif headline over a day and night image split", title: "Resort booking site", role: "Design and front-end", tags: ["Next.js", "Motion"], note: "Day and night in one hero, a direct-booking flow, and type that carries the page." },
  { span: 2, src: "/design-work/ops-app.jpg", alt: "Operations dashboard with a kanban pipeline of quotes and orders; names blurred", title: "Operations dashboard redesign", role: "UX redesign", tags: ["Figma", "React", "Design system"], note: "Order pipeline board, quote generator and reports rebuilt around one workflow. Client data blurred." },
  { span: 2, src: "/design-work/training-centre.jpg", alt: "Coaching institute website with a serif display headline on cream", title: "Coaching institute website", role: "Design and front-end", tags: ["HTML", "CSS", "Supabase"], note: "Faculty, courses, locations and an enquiry form for a civil services training centre." },
  { span: 3, src: "/design-work/itinerary.jpg", alt: "Editorial travel itinerary cover titled Discovery Bali", title: "Bali itinerary", role: "Editorial design", tags: ["HTML to PDF", "Typography"], note: "A printable itinerary laid out like a travel magazine, from cover to day pages." },
  { span: 3, src: "/design-work/outreach-desk.jpg", alt: "Approval-first outreach tool: today view with message queue; names blurred", title: "Outreach Desk", role: "Product design", tags: ["Design comps", "Email"], note: "An approval-first tool: review each drafted message, approve, and nothing sends until you press the button." },
]

export function DesignWorkSection() {
  const dlg = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState<number | null>(null)
  const w = open === null ? null : designWork[open]
  const show = (i: number) => { setOpen(i); dlg.current?.showModal() }
  return (
    <section id="design" className="max-w-[1200px] mx-auto px-8 py-28 scroll-mt-14">
      <FadeUp>
        <h2 className="leading-[1] tracking-[-0.025em] mb-3"
          style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic", fontWeight: 400, fontSize: "clamp(32px, 4vw, 48px)", color: "#ededed" }}>
          Design work
        </h2>
        <p className="text-[14px] leading-[1.8] mb-12" style={{ color: "#bbb", maxWidth: 560 }}>
          Websites, apps and documents I designed and built. Client names and data are withheld; walkthroughs on request.
        </p>
      </FadeUp>
      <div className="grid gap-x-8 gap-y-14 md:grid-cols-6">
        {designWork.map((d, i) => (
          <FadeUp key={d.title} delay={(i % 3) * 0.05} className={SPAN[d.span]}>
            <button type="button" onClick={() => show(i)} aria-label={`Enlarge: ${d.title}`}
              className="group relative block w-full mb-5 cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={d.src} alt={d.alt} width={1400} height={875} loading="lazy"
                className="w-full aspect-[16/10] object-cover object-top transition-transform duration-300 group-hover:scale-[1.01]" style={{ border: "1px solid #1c1d22", borderRadius: 4 }} />
              <span className="absolute right-3 bottom-3 w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200"
                style={{ background: "rgba(0,0,0,0.7)", border: "1px solid #333", color: "#ededed" }}><ZoomIn className="w-4 h-4" /></span>
            </button>
            <h3 className="text-[15px] mb-1" style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic", color: "#ededed" }}>{d.title}</h3>
            <p className="text-xs mb-3" style={{ color: "#999" }}>{d.role}</p>
            <p className="text-[13px] leading-[1.7] mb-4" style={{ color: "#bbb", maxWidth: 520 }}>{d.note}</p>
            <div className="flex flex-wrap gap-1.5">
              {d.tags.map(t => (
                <span key={t} className="text-xs px-2.5 py-1 rounded-full" style={{ border: "1px solid #333", color: "#ccc" }}>{t}</span>
              ))}
            </div>
          </FadeUp>
        ))}
      </div>
      <dialog ref={dlg} aria-label={w ? w.title : "Project preview"} onClose={() => setOpen(null)}
        onClick={e => { if (e.target === dlg.current) dlg.current?.close() }}
        className="m-auto p-0 bg-transparent backdrop:bg-black/85 max-w-[min(1400px,94vw)] w-full">
        {w && (
          <div className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={w.src} alt={w.alt} className="w-full h-auto max-h-[84vh] object-contain" style={{ borderRadius: 4, background: "#000" }} />
            <p className="text-xs mt-3" style={{ color: "#ccc" }}>{w.title} · {w.role}</p>
            <button type="button" onClick={() => dlg.current?.close()} aria-label="Close preview" autoFocus
              className="absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
              style={{ background: "rgba(0,0,0,0.75)", border: "1px solid #444", color: "#fff" }}><X className="w-4 h-4" /></button>
          </div>
        )}
      </dialog>
    </section>
  )
}

function AssistantMark({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 5 L10.5 15" stroke="#ededed" strokeWidth="3" strokeLinecap="round" />
      <path d="M17 5 L13.5 15" stroke="#f97316" strokeWidth="3" strokeLinecap="round" />
      <path d="M12 21 V16" stroke="#ededed" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

type SourceKey = "p3" | "p5" | "p5b" | "p12" | "p41"
const SOURCES: Record<SourceKey, { page: number; first: number; lines: string[]; hl: [number, number] }> = {
  p3: { page: 3, first: 5, hl: [8, 9], lines: ["3. PERIOD OF INSURANCE", "3.1 This Policy covers loss occurring during", "the Period of Insurance.", "3.2 The Period is twelve (12) months from the", "Inception Date shown in the Schedule.", "3.3 Cover ends at 24:00 on the expiry date.", "3.4 Renewal needs written agreement."] },
  p5: { page: 5, first: 1, hl: [2, 3], lines: ["5. LIMITS", "5.1 The Limit of Liability is the amount", "stated in the Schedule for each Occurrence.", "5.2 The Limit is reduced by any payment", "already made for the same Occurrence.", "5.3 Defence costs are inside the Limit.", "5.4 No other limit applies unless endorsed."] },
  p5b: { page: 5, first: 1, hl: [6, 6], lines: ["5. LIMITS", "5.1 The Limit of Liability is the amount", "stated in the Schedule for each Occurrence.", "5.2 The Limit is reduced by any payment", "already made for the same Occurrence.", "5.3 Defence costs are inside the Limit.", "5.4 No other limit applies unless endorsed."] },
  p12: { page: 12, first: 4, hl: [5, 9], lines: ["12. EXCLUSIONS", "12.1 This Policy does not cover loss arising from:", "(a) war, invasion or acts of foreign enemies;", "(b) nuclear or radioactive contamination;", "(c) wilful or dishonest acts of the Insured;", "(d) losses known before the Inception Date.", "12.2 Exclusions apply to all sections."] },
  p41: { page: 41, first: 1, hl: [2, 3], lines: ["ENDORSEMENT 4", "The Period of Insurance is extended by", "thirty (30) days at no additional premium.", "All other terms remain unchanged.", "Signed for the Insurer.", "", ""] },
}
const ANSWER: { k: string; v: string; cites: { key: SourceKey; label: string }[] }[] = [
  { k: "Cover period", v: "12 months from the inception date, extended by 30 days under Endorsement 4.", cites: [{ key: "p3", label: "p.3, l.8" }, { key: "p41", label: "p.41, l.2" }] },
  { k: "Limit of liability", v: "The amount stated in the Schedule, for each occurrence.", cites: [{ key: "p5", label: "p.5, l.2" }] },
  { k: "Main exclusions", v: "War, nuclear contamination, wilful acts, and losses known before inception.", cites: [{ key: "p12", label: "p.12, l.5-9" }] },
]

// Insurance document assistant: the sample content is generic. Citations are real controls, and the source pane
// shows the cited lines highlighted, which is what the system does for every answer.
function InsuranceAssistantMockup() {
  const reduce = useReducedMotion()
  const [sel, setSel] = useState<SourceKey>("p12")
  const LINE = "#1c1d22", ACC = "#f97316"
  const src = SOURCES[sel]
  const rise = (d: number) => ({ initial: reduce ? false : { opacity: 0, y: 6 }, animate: { opacity: 1, y: 0 }, transition: { delay: d, duration: 0.35 } } as const)
  return (
    <div className="flex flex-col h-full" style={{ background: "transparent", color: "#ededed" }}>
      <WindowChrome title="insurance-assistant · workspace" />
      <div className="flex items-center gap-3 px-3 py-2 flex-shrink-0" style={{ background: "#050505", borderBottom: `1px solid ${LINE}` }}>
        <div className="flex items-center gap-1.5">
          <AssistantMark />
          <span className="text-[12px] font-semibold tracking-tight">Insurance AI</span>
        </div>
        <div className="flex-1 flex items-center gap-2 px-2.5 py-1.5 rounded-full" style={{ border: `1px solid ${LINE}`, background: "#0a0a0a" }}>
          <Search className="w-3 h-3" style={{ color: "#7a7a7a" }} />
          <span className="text-[10px]" style={{ color: "#7a7a7a" }}>Search chats, templates and documents</span>
        </div>
        <span className="w-5 h-5 rounded-full flex items-center justify-center text-[8px] font-semibold" style={{ background: "#1a1208", color: ACC }}>ME</span>
        <Bell className="w-3.5 h-3.5" style={{ color: "#bbb" }} />
      </div>

      <div className="flex-1 grid min-h-0" style={{ gridTemplateColumns: "23% 1fr 31%" }}>
        {/* left rail */}
        <div className="p-3 flex flex-col gap-3 min-h-0" style={{ borderRight: `1px solid ${LINE}`, background: "#050505" }}>
          <div className="flex items-center gap-1.5 text-[11px] font-semibold">
            <Building2 className="w-3 h-3" /> Personal workspace <ChevronDown className="w-3 h-3" />
          </div>
          <span className="text-[10px] px-2.5 py-1.5 rounded-md flex items-center justify-center gap-1 font-medium" style={{ background: "#ededed", color: "#000" }}><Plus className="w-3 h-3" />New chat</span>
          <div>
            <p className="text-[9px] font-semibold tracking-wide mb-1.5" style={{ color: "#999" }}>CHAT HISTORY</p>
            {["Cover period and exclusions", "Summarise the schedule", "Quick question"].map((h, i) => (
              <p key={h} className="text-[10px] px-2 py-1.5 rounded-md mb-1 truncate" style={i === 0 ? { background: LINE, color: "#ededed" } : { color: "#bbb" }}>{h}</p>
            ))}
          </div>
          <div>
            <p className="text-[9px] font-semibold tracking-wide mb-1.5" style={{ color: "#999" }}>TEMPLATES</p>
            <p className="text-[10px] px-2 py-1.5 rounded-md flex items-center gap-1.5" style={{ border: `1px solid ${LINE}`, color: "#bbb" }}><FileText className="w-3 h-3" />Policy summary</p>
          </div>
        </div>

        {/* chat */}
        <div className="flex flex-col min-h-0 px-4 py-3 gap-3">
          <motion.p {...rise(0.15)} className="self-end text-[10px] px-2 py-1 rounded-md flex items-center gap-1" style={{ border: `1px solid ${LINE}`, color: "#bbb", background: "#0a0a0a" }}>
            <FileText className="w-3 h-3" style={{ color: ACC }} /> Sample_Policy_2026.pdf
          </motion.p>
          <motion.p {...rise(0.3)} className="self-end text-[11px] leading-[1.5] px-3 py-2 rounded-2xl max-w-[88%]" style={{ background: LINE, color: "#ededed" }}>
            What is the cover period, and what are the main exclusions?
          </motion.p>
          <motion.div {...rise(0.5)} className="flex gap-2">
            <span className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ border: `1px solid ${LINE}`, background: "#0a0a0a" }}><AssistantMark size={13} /></span>
            <div className="rounded-xl px-3 py-2.5 flex-1 min-w-0" style={{ background: "#0a0a0a", border: `1px solid ${LINE}` }}>
              <p className="text-[9px] font-semibold tracking-wide mb-2" style={{ color: ACC }}>AI ANSWER · FROM YOUR DOCUMENT</p>
              {ANSWER.map(r => (
                <div key={r.k} className="mb-2.5">
                  <p className="text-[11px] leading-[1.5]"><span className="font-semibold">{r.k}. </span><span style={{ color: "#ccc" }}>{r.v}</span></p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {r.cites.map(c => (
                      <button key={c.key} type="button" aria-pressed={sel === c.key} onClick={() => setSel(c.key)}
                        className="font-mono text-[9px] px-1.5 py-0.5 rounded cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-white"
                        style={sel === c.key ? { background: "#1a1208", color: ACC, border: `1px solid ${ACC}` } : { background: "transparent", color: "#bbb", border: "1px solid #333" }}>
                        {c.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              <p className="text-[10px] leading-[1.5] pt-2" style={{ color: "#999", borderTop: `1px solid ${LINE}` }}>The cover period appears in 2 places, so both are listed. Check the cited pages before relying on this.</p>
              <div className="flex items-center gap-3 mt-2" style={{ color: "#7a7a7a" }}>
                <ThumbsUp className="w-3 h-3" /><ThumbsDown className="w-3 h-3" /><Copy className="w-3 h-3" /><RefreshCw className="w-3 h-3" />
              </div>
            </div>
          </motion.div>
          <motion.p {...rise(0.7)} className="self-end text-[11px] leading-[1.5] px-3 py-2 rounded-2xl max-w-[88%]" style={{ background: LINE, color: "#ededed" }}>
            Are defence costs covered?
          </motion.p>
          <motion.div {...rise(0.9)} className="flex gap-2">
            <span className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ border: `1px solid ${LINE}`, background: "#0a0a0a" }}><AssistantMark size={13} /></span>
            <div className="rounded-xl px-3 py-2.5 flex-1 min-w-0" style={{ background: "#0a0a0a", border: `1px solid ${LINE}` }}>
              <p className="text-[11px] leading-[1.5]" style={{ color: "#ccc" }}>Yes, but they sit inside the Limit of Liability, so they reduce what is left to pay claims.</p>
              <button type="button" aria-pressed={sel === "p5b"} onClick={() => setSel("p5b")}
                className="font-mono text-[9px] px-1.5 py-0.5 rounded cursor-pointer mt-1 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-white"
                style={sel === "p5b" ? { background: "#1a1208", color: ACC, border: `1px solid ${ACC}` } : { background: "transparent", color: "#bbb", border: "1px solid #333" }}>
                p.5, l.6
              </button>
            </div>
          </motion.div>
          <div className="mt-auto flex flex-col gap-2">
            <div className="flex gap-1.5">
              {["Create report", "Compare with schedule"].map(t => (
                <span key={t} className="text-[9px] px-2 py-1 rounded-full" style={{ border: "1px solid #333", color: "#bbb" }}>{t}</span>
              ))}
            </div>
            <div className="flex items-center gap-2 px-2.5 py-2 rounded-xl" style={{ border: `1px solid ${LINE}`, background: "#0a0a0a" }}>
              <span className="w-4 h-4 rounded-full flex items-center justify-center" style={{ border: `1px solid ${ACC}`, color: ACC }}><Plus className="w-2.5 h-2.5" /></span>
              <span className="text-[10px] flex-1" style={{ color: "#7a7a7a" }}>Ask about this policy</span>
              <Mic className="w-3 h-3" style={{ color: "#7a7a7a" }} />
              <Send className="w-3 h-3" style={{ color: "#7a7a7a" }} />
            </div>
          </div>
        </div>

        {/* sources */}
        <div className="p-3 min-h-0 flex flex-col gap-3" style={{ borderLeft: `1px solid ${LINE}`, background: "#050505" }}>
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-semibold">Sources</p>
            <span className="w-5 h-5 rounded-md flex items-center justify-center" style={{ border: `1px solid ${LINE}`, color: "#bbb" }}><Upload className="w-3 h-3" /></span>
          </div>
          {[{ n: "Sample_Policy_2026.pdf", m: "48 pages", on: true }, { n: "Sample_Schedule.xlsx", m: "2 MB", on: false }].map(d => (
            <div key={d.n} className="flex items-center gap-1.5 p-1.5 rounded-lg" style={{ border: `1px solid ${LINE}`, background: "#0a0a0a" }}>
              <span className="w-3 h-3 rounded-[3px] flex items-center justify-center flex-shrink-0" style={d.on ? { background: "#ededed", color: "#000" } : { border: "1px solid #333" }}>{d.on && <Check className="w-2 h-2" />}</span>
              <span className="flex-1 min-w-0"><span className="block text-[10px] truncate">{d.n}</span><span className="block text-[9px]" style={{ color: "#7a7a7a" }}>{d.m}</span></span>
            </div>
          ))}
          <div className="rounded-lg overflow-hidden min-h-0" style={{ border: `1px solid ${LINE}`, background: "#0a0a0a" }}>
            <div className="flex items-center justify-between px-2.5 py-1.5" style={{ borderBottom: `1px solid ${LINE}` }}>
              <span className="text-[9px] font-semibold tracking-wide" style={{ color: "#999" }}>CITED LINES</span>
              <span className="font-mono text-[9px]" style={{ color: ACC }}>p.{src.page}</span>
            </div>
            <div className="py-1.5">
              {src.lines.map((t, i) => {
                const n = src.first + i
                const on = n >= src.hl[0] && n <= src.hl[1]
                return (
                  <div key={sel + n} className="flex gap-2 px-2.5 py-[3px]" style={{ background: on ? "rgba(249,115,22,0.12)" : "transparent" }}>
                    <span className="font-mono text-[9px] w-3 text-right flex-shrink-0" style={{ color: on ? ACC : "#555" }}>{n}</span>
                    <span className="text-[9.5px] leading-[1.45]" style={{ color: on ? "#ededed" : "#999" }}>{t}</span>
                  </div>
                )
              })}
            </div>
          </div>
          <div>
            <p className="text-[9px] font-semibold tracking-wide mb-1.5" style={{ color: "#999" }}>JUMP TO SECTION</p>
            {([["p3", "3  Period of insurance"], ["p5", "5  Limits"], ["p12", "12  Exclusions"], ["p41", "Endorsement 4"]] as [SourceKey, string][]).map(([k, label]) => (
              <button key={k} type="button" onClick={() => setSel(k)}
                className="w-full flex items-center justify-between text-left text-[10px] px-2 py-1.5 rounded-md mb-1 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-white"
                style={sel === k ? { background: LINE, color: "#ededed" } : { color: "#bbb" }}>
                <span>{label}</span><span className="font-mono text-[9px]" style={{ color: sel === k ? ACC : "#7a7a7a" }}>p.{SOURCES[k].page}</span>
              </button>
            ))}
          </div>
          <p className="text-[9px] leading-[1.5]" style={{ color: "#7a7a7a" }}>Select a citation to see the exact lines the answer came from.</p>
        </div>
      </div>
    </div>
  )
}

// make.com-style scenario map, laid out like the real scenario: a scheduled flow that fans out per source,
// and a second flow that writes, publishes and posts. Names of private accounts are not shown.
type FlowNode = { id: string; x: number; y: number; c: string; icon: "sheet" | "router" | "ai" | "globe" | "doc" | "chat" | "moon" | "text" | "mail" | "code" | "search" | "in" | "src" }
const FLOW_COLORS = { sheet: "#2f7a4d", router: "#7fb85a", ai: "#5b8def", globe: "#3b82e0", doc: "#5b8def", chat: "#7b7be0", moon: "#a48be0", text: "#a48be0", mail: "#2b6cb0", code: "#e5705a", search: "#e5705a", in: "#2f6fa8", src: "#0e1c4a" } as const
const fn = (id: string, x: number, y: number, icon: FlowNode["icon"]): FlowNode => ({ id, x: x - 110, y: y - 70, c: FLOW_COLORS[icon], icon })
const flowNodes: FlowNode[] = [
  fn("ex", 149, 347, "sheet"), fn("r1", 228, 347, "router"), fn("src", 307, 307, "src"), fn("r2", 386, 307, "router"),
  fn("ai1", 466, 148, "ai"), fn("ai2", 466, 307, "ai"), fn("ai3", 466, 466, "ai"),
  fn("r3a", 545, 148, "router"), fn("r3b", 545, 307, "router"), fn("r3c", 545, 466, "router"),
  fn("w1", 625, 108, "globe"), fn("d1", 625, 188, "doc"), fn("t1", 704, 188, "chat"),
  fn("w2", 625, 267, "globe"), fn("d2", 625, 347, "doc"), fn("t2", 704, 347, "chat"),
  fn("w3", 625, 426, "globe"), fn("d3", 625, 505, "doc"), fn("t3", 704, 505, "chat"),
  fn("tA", 307, 585, "chat"), fn("tB", 386, 585, "chat"),
  ...(["moon", "ai", "text", "text", "sheet", "globe", "mail", "code", "search", "in", "in", "chat"] as FlowNode["icon"][]).map((ic, i) => ({ id: `b${i}`, x: 149 + i * 79.3 - 110, y: 600, c: FLOW_COLORS[ic], icon: ic })),
]
const flowEdges: [string, string][] = [
  ["ex", "r1"], ["r1", "src"], ["r1", "tA"], ["tA", "tB"], ["src", "r2"],
  ["r2", "ai1"], ["r2", "ai2"], ["r2", "ai3"],
  ["ai1", "r3a"], ["ai2", "r3b"], ["ai3", "r3c"],
  ["r3a", "w1"], ["r3a", "d1"], ["d1", "t1"], ["r3b", "w2"], ["r3b", "d2"], ["d2", "t2"], ["r3c", "w3"], ["r3c", "d3"], ["d3", "t3"],
  ...Array.from({ length: 11 }, (_, i) => [`b${i}`, `b${i + 1}`] as [string, string]),
]
const FLOW_ICON = { sheet: Sheet, router: Split, ai: Sparkles, globe: Globe, doc: FileText, chat: MessageSquare, moon: Moon, text: Type, mail: Mail, code: Code, search: FileSearch, src: FileSearch } as const

function ScenarioMap() {
  const byId = Object.fromEntries(flowNodes.map(n => [n.id, n]))
  return (
    <svg viewBox="10 10 940 630" className="w-full h-auto" role="img"
      aria-label="Scenario map: a scheduled spreadsheet trigger fans out to AI steps and notifications, and a second flow writes the post, publishes it and posts it to LinkedIn.">
      {flowEdges.map(([a, b]) => (
        <line key={a + b} x1={byId[a].x} y1={byId[a].y} x2={byId[b].x} y2={byId[b].y}
          stroke={byId[a].c} strokeOpacity="0.6" strokeWidth="3" strokeLinecap="round" strokeDasharray="0.5 7" />
      ))}
      {flowNodes.map((n) => {
        const Icon = n.icon === "in" ? null : FLOW_ICON[n.icon]
        return (
          <g key={n.id}>
            <circle cx={n.x} cy={n.y} r="24" fill={n.c} />
            {Icon ? <Icon x={n.x - 10} y={n.y - 10} width={20} height={20} color="#fff" strokeWidth={2} />
              : <text x={n.x} y={n.y + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill="#fff">in</text>}
            {n.id === "ex" && <><circle cx={n.x - 17} cy={n.y + 17} r="10" fill="#030303" stroke="#2f7a4d" strokeWidth="2" /><Clock x={n.x - 22} y={n.y + 12} width={10} height={10} color="#7fd19a" strokeWidth={2.4} /></>}
          </g>
        )
      })}
    </svg>
  )
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const projects = [
  {
    title: "Business Analyzer",
    sub: "Predictive Financial Analysis",
    year: "2025",
    desc: "Feed in your business numbers and see exactly where you're headed. ML model compares predicted vs. actual performance to surface trends and flag risks before they compound.",
    tags: ["Python", "Machine Learning", "FastAPI", "React", "TypeScript"],
    link: "https://business-analysis-3h9.pages.dev/",
    github: "https://github.com/Kanishk1217/business-analysis",
    Mockup: BusinessAnalyzerMockup,
  },
  {
    title: "CSV Analyzer",
    sub: "Instant Data Analysis",
    year: "2024",
    desc: "Upload any CSV and get a full column-by-column breakdown in seconds. Types, distributions, null rates, correlations. No code, no setup. Just answers.",
    tags: ["Python", "Pandas", "FastAPI", "React"],
    link: "https://csv--analysis.pages.dev/",
    github: "https://github.com/Kanishk1217/csv-analysis",
    Mockup: CSVAnalyzerMockup,
  },
  {
    title: "FinanceAI",
    sub: "AI-Powered Finance Tracker",
    year: "2026",
    desc: "Connect your real bank via Plaid. Automatic transaction sync, smart budget tracking, and AI-generated spending insights. Full-stack: React + FastAPI + PostgreSQL.",
    tags: ["React", "FastAPI", "PostgreSQL", "Plaid", "TypeScript"],
    link: "https://financial-ai.pages.dev",
    github: "https://github.com/Kanishk1217/Financial_AI",
    Mockup: FinanceAIMockup,
  },
  {
    title: "Credit Scoring ML",
    sub: "Loan Default Risk Engine",
    year: "2026",
    desc: "Classical ML through to a hybrid XGBoost + LSTM model, served behind a hardened FastAPI service with key-based auth. Calibrated probabilities, cost-based decision thresholds, fairness audits, and PSI drift monitoring.",
    tags: ["Python", "XGBoost", "PyTorch", "FastAPI", "React"],
    link: "https://credit-scoring-ml.pages.dev/",
    github: "https://github.com/Kanishk1217/credit-scoring-ml",
    Mockup: CreditScoringMockup,
  },
  {
    title: "Insurance Document AI",
    sub: "Insurance-specific assistant",
    year: "2026",
    desc: "An AI assistant for insurance documents, being trained on AWS. Documents are indexed in S3, retrieval runs on Lambda, and the chat answers from the files you upload. Workspaces, saved templates and one-click reports sit around the chat.",
    tags: ["AWS Lambda", "S3", "RAG", "Python"],
    link: "",
    github: "",
    Mockup: InsuranceAssistantMockup,
  },
]

// Teaser subset of app/services/page.tsx : prices must match that file.
// The hero card is the last entry; the rest fill the right-hand column.
const TEASER = ["07", "08", "02", "04"]
const services = TEASER.map(n => allServices.find(x => x.num === n)!)

const marqueeItems = [
  "Python", "TypeScript", "FastAPI", "React", "Next.js",
  "Machine Learning", "XGBoost", "PyTorch", "PostgreSQL",
  "Docker", "Data Analysis", "Automation", "AI Development",
]

// ─── Automation Section ──────────────────────────────────────────────────────
// Internal tooling with no public artifact. Deliberately has no Source or Live
// Demo affordance : the tag states why instead of showing a dead button.
export function AutomationSection() {
  const labels = [
    { name: "Needs reply", count: 4, w: 26 },
    { name: "Waiting on them", count: 11, w: 62 },
    { name: "Invoices", count: 3, w: 18 },
    { name: "Archive · auto", count: 128, w: 100 },
  ]
  const week = [62, 48, 71, 39, 55, 28, 34]
  return (
    <section className="max-w-[1200px] mx-auto px-8 py-28">
      <div className="mb-16">
        <Reveal>
          <h2 className="text-[clamp(36px,5vw,52px)] leading-[1] tracking-[-0.025em]"
            style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic", fontWeight: 400 }}>
            Automation
          </h2>
        </Reveal>
      </div>

      <FadeUp>
        <div className="rounded-xl grid grid-cols-1 lg:grid-cols-[1fr_520px] overflow-hidden"
          style={{ border: "1px solid #1c1d22" }}>

          {/* Copy */}
          <div className="p-8 lg:p-10">
            <p className="text-xs font-medium mb-4" style={{ color: "#f97316" }}>
              Internal tool · no public demo
            </p>
            <h3 className="text-[clamp(22px,2.6vw,30px)] leading-[1.15] tracking-[-0.02em] mb-2"
              style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic", fontWeight: 400, color: "#ededed" }}>
              Gmail Inbox Automation System
            </h3>
            <p className="text-xs mb-7" style={{ color: "#999" }}>
              Google Apps Script · 2026 – Present
            </p>
            <p className="text-[14px] leading-[1.8] mb-6" style={{ color: "#bbb", maxWidth: 460 }}>
              Runs on my own inbox: auto-labels every thread on arrival, validates
              what is genuinely unread against what only looks unread, and writes a
              Sheets-backed dashboard that tracks how long replies actually take.
            </p>
            <p className="text-[14px] leading-[1.8] mb-8" style={{ color: "#bbb", maxWidth: 460 }}>
              The result is no manual sorting, nothing missed, and real numbers on
              response speed instead of a guess.
            </p>
            <div className="flex flex-wrap gap-1.5">
              {["Apps Script", "Gmail", "Google Sheets", "Automation"].map(tag => (
                <span key={tag} className="text-xs px-2.5 py-1 rounded-full"
                  style={{ border: "1px solid #333", color: "#ccc" }}>{tag}</span>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div className="p-6 lg:p-8 flex flex-col gap-5"
            style={{ background: "#030303", borderLeft: "1px solid #1c1d22" }}>
            <div>
              <p className="text-xs font-medium tracking-widest mb-3" style={{ color: "#ccc" }}>Auto-applied labels</p>
              <div className="space-y-2.5">
                {labels.map((l, i) => (
                  <div key={l.name}>
                    <div className="flex items-baseline justify-between mb-1">
                      <span className="text-xs" style={{ color: "#bbb" }}>{l.name}</span>
                      <span className="text-xs" style={{ color: "#7a7a7a" }}>{l.count}</span>
                    </div>
                    <div className="h-1 w-full rounded-full" style={{ background: "#0a0a0a" }}>
                      <motion.div className="h-1 rounded-full" style={{ background: "#222" }}
                        initial={{ width: 0 }} whileInView={{ width: `${l.w}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.15 + i * 0.08, duration: 0.7 }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ borderTop: "1px solid #1c1d22" }} className="pt-5">
              <p className="text-xs font-medium tracking-widest mb-2" style={{ color: "#ccc" }}>Median reply time</p>
              <p className="text-[24px] font-semibold leading-none mb-3"
                style={{ fontFamily: "var(--font-playfair)", color: "#ededed" }}>3h 12m</p>
              <div className="flex items-end gap-1" style={{ height: 34 }}>
                {week.map((h, i) => (
                  <motion.div key={i} className="flex-1 rounded-[1px]"
                    style={{ background: i === week.length - 1 ? "#ededed" : "#191919" }}
                    initial={{ height: "0%" }} whileInView={{ height: `${h}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.05, duration: 0.5 }} />
                ))}
              </div>
              <div className="flex gap-1 mt-1.5">
                {["M","T","W","T","F","S","S"].map((d, i) => (
                  <span key={i} className="flex-1 text-xs text-center" style={{ color: "#7a7a7a" }}>{d}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </FadeUp>

      <FadeUp>
        <div className="rounded-xl grid grid-cols-1 lg:grid-cols-[1fr_520px] overflow-hidden mt-10"
          style={{ border: "1px solid #1c1d22" }}>
          <div className="p-8 lg:p-10">
            <p className="text-xs font-medium mb-4" style={{ color: "#f97316" }}>
              Internal tool · no public demo
            </p>
            <h3 className="text-[clamp(22px,2.6vw,30px)] leading-[1.15] tracking-[-0.02em] mb-2"
              style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic", fontWeight: 400, color: "#ededed" }}>
              Link to Blog to LinkedIn Pipeline
            </h3>
            <p className="text-xs mb-7" style={{ color: "#999" }}>make.com · 2026</p>
            <p className="text-[14px] leading-[1.8] mb-6" style={{ color: "#bbb", maxWidth: 460 }}>
              A scheduled scenario reads a sheet of source links, an Instagram post or a newsletter. It scrapes each source,
              has the AI write a blog post from it, publishes the post to the website through GitHub, and posts it to LinkedIn.
              A Teams message reports every run.
            </p>
            <p className="text-[14px] leading-[1.8] mb-8" style={{ color: "#bbb", maxWidth: 460 }}>
              One link in, one published post out, with no step in between to do by hand.
            </p>
            <div className="flex flex-wrap gap-1.5">
              {["make.com", "Excel", "AI writing", "GitHub", "LinkedIn", "Teams"].map(tag => (
                <span key={tag} className="text-xs px-2.5 py-1 rounded-full"
                  style={{ border: "1px solid #333", color: "#ccc" }}>{tag}</span>
              ))}
            </div>
          </div>
          <div className="p-6 lg:p-8 flex flex-col justify-center border-t lg:border-t-0 lg:border-l min-w-0" style={{ background: "#030303", borderColor: "#1c1d22" }}>
            <p className="text-xs font-medium tracking-widest mb-4" style={{ color: "#ccc" }}>Scenario map<span className="lg:hidden" style={{ color: "#999" }}> · swipe</span></p>
            <div className="overflow-x-auto -mx-2 px-2"><div className="min-w-[480px] lg:min-w-0"><ScenarioMap /></div></div>
          </div>
        </div>
      </FadeUp>
    </section>
  )
}

// ─── Scroll band math ────────────────────────────────────────────────────────
// Each project owns 1/n of the scroll. Crossfades are centred on the segment
// boundaries with half-width W, so they stay in sync with the progress pills.
// The first project starts fully opaque and the last holds to 1.0 : without
// those clamps a project silently never appears.
type Project = (typeof projects)[number]

function bandKeyframes(i: number, n: number) {
  const seg = 1 / n
  const W = Math.min(0.065, seg / 3)
  const fadeIn = i * seg
  const fadeOut = (i + 1) * seg
  const first = i === 0
  const last = i === n - 1

  if (first && last) return { times: [0, 1], op: [1, 1], y: [0, 0], mock: [0, 0] }
  if (first) return {
    times: [0, fadeOut - W, fadeOut + W, 1],
    op: [1, 1, 0, 0], y: [0, 0, -20, -20], mock: [0, 0, -80, -80],
  }
  if (last) return {
    times: [0, fadeIn - W, fadeIn + W, 1],
    op: [0, 0, 1, 1], y: [20, 20, 0, 0], mock: [80, 80, 0, 0],
  }
  return {
    times: [0, fadeIn - W, fadeIn + W, fadeOut - W, fadeOut + W, 1],
    op: [0, 0, 1, 1, 0, 0], y: [20, 20, 0, 0, -20, -20], mock: [80, 80, 0, 0, -80, -80],
  }
}

// Split into two children so each calls useTransform unconditionally : they sit
// in different DOM containers, so this can't be one component.
function ProjectText({ p, i, n, progress, active }: {
  p: Project; i: number; n: number; progress: MotionValue<number>; active: boolean
}) {
  const kf = bandKeyframes(i, n)
  const opacity = useTransform(progress, kf.times, kf.op)
  const y = useTransform(progress, kf.times, kf.y)
  return (
    <motion.div
      className="absolute inset-0"
      style={{ opacity, y, pointerEvents: active ? "auto" : "none" }}
    >
      <h3 className="leading-[1] tracking-[-0.025em] mb-2"
        style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic", fontWeight: 400, fontSize: "clamp(32px, 4vw, 48px)", color: "#ededed" }}>
        {p.title}
      </h3>
      <p className="text-xs mb-7" style={{ color: "#999" }}>
        {p.sub} · {p.year}
      </p>
      <p className="text-[14px] leading-[1.8] mb-7" style={{ color: "#bbb", maxWidth: 380 }}>
        {p.desc}
      </p>
      <div className="flex flex-wrap gap-1.5 mb-8">
        {p.tags.map(tag => (
          <span key={tag} className="text-xs px-2.5 py-1 rounded-full"
            style={{ border: "1px solid #333", color: "#ccc" }}>{tag}</span>
        ))}
      </div>
      <div className="flex items-center gap-4">
        {p.github && (
          <a href={p.github} target="_blank" rel="noopener noreferrer"
            className="text-xs flex items-center gap-1.5 min-h-11 transition-colors hover:text-white"
            style={{ color: "#ccc" }}>
            <SiGithub className="w-3.5 h-3.5" /> Source
          </a>
        )}
        {p.link && (
          <a href={p.link} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 min-h-11 text-xs font-medium transition-colors hover:bg-[#e8e8e8]"
            style={{ background: "#fff", color: "#000", borderRadius: 3 }}>
            Live Demo <ExternalLink className="w-3 h-3" />
          </a>
        )}
      </div>
    </motion.div>
  )
}

function ProjectMockup({ p, i, n, progress }: {
  p: Project; i: number; n: number; progress: MotionValue<number>
}) {
  const kf = bandKeyframes(i, n)
  const opacity = useTransform(progress, kf.times, kf.op)
  const y = useTransform(progress, kf.times, kf.mock)
  const M = p.Mockup
  return (
    <motion.div className="absolute inset-0" style={{ opacity, y }}>
      <M />
    </motion.div>
  )
}

// Phones: render the desktop mockup at design size and scale it to the screen width.
function FitMock({ Mockup, w = 760, h = 520 }: { Mockup: () => React.ReactElement; w?: number; h?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [k, setK] = useState(0.5)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(() => setK(el.clientWidth / w))
    ro.observe(el)
    return () => ro.disconnect()
  }, [w])
  return (
    <div ref={ref} className="relative w-full overflow-hidden rounded-lg" style={{ height: h * k, border: "1px solid #1c1d22", background: "#050505" }}>
      <div style={{ width: w, height: h, transform: `scale(${k})`, transformOrigin: "top left", position: "relative" }}><Mockup /></div>
    </div>
  )
}

// ─── Work Section (scroll-scrubbed) ──────────────────────────────────────────
export function WorkSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] })
  const n = projects.length

  // Active index drives only the progress pills
  const [active, setActive] = useState(0)
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(projects.length - 1, Math.floor(v * projects.length)))
  })

  return (
    <section id="work">
      <div className="max-w-[1200px] mx-auto px-8 pt-20 pb-6">
        <Reveal>
          <h2 className="text-[clamp(40px,5.5vw,58px)] leading-[1] tracking-[-0.025em]"
            style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic", fontWeight: 400 }}>
            Selected work
          </h2>
        </Reveal>
      </div>

      {/* Phones and tablets: plain stacked projects, no pinned scroll */}
      <div className="lg:hidden px-5 sm:px-8 pb-16 flex flex-col gap-14">
        {projects.map(p => (
          <article key={p.title}>
            <FitMock Mockup={p.Mockup} />
            <h3 className="mt-6 mb-1 leading-[1.05] tracking-[-0.02em]" style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic", fontWeight: 400, fontSize: 32, color: "#ededed" }}>{p.title}</h3>
            <p className="text-xs mb-4" style={{ color: "#999" }}>{p.sub} · {p.year}</p>
            <p className="text-[14px] leading-[1.75] mb-5" style={{ color: "#bbb" }}>{p.desc}</p>
            <div className="flex flex-wrap gap-1.5 mb-5">
              {p.tags.map(tag => <span key={tag} className="text-xs px-2.5 py-1 rounded-full" style={{ border: "1px solid #333", color: "#ccc" }}>{tag}</span>)}
            </div>
            <div className="flex items-center gap-4">
              {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" className="text-xs flex items-center gap-1.5 min-h-11" style={{ color: "#ccc" }}><SiGithub className="w-3.5 h-3.5" /> Source</a>}
              {p.link && <a href={p.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-4 min-h-11 text-xs font-medium" style={{ background: "#fff", color: "#000", borderRadius: 3 }}>Live Demo <ExternalLink className="w-3 h-3" /></a>}
            </div>
          </article>
        ))}
      </div>

      {/* ~133vh of scroll per project */}
      <div ref={containerRef} className="hidden lg:block" style={{ height: `${n * 133}vh` }}>
        <div className="sticky overflow-hidden" style={{ top: 56, height: "calc(100vh - 56px)" }}>

          {/* Full-viewport flex: text aligns to page grid, mockup fills right edge-to-edge */}
          <div className="h-full flex flex-col lg:flex-row items-stretch">

            {/* Left: text panel : left padding mirrors the page's max-w-[1200px] mx-auto px-8 */}
            <div
              className="w-full lg:w-[42%] flex items-center py-8 lg:py-0 pr-10"
              style={{ paddingLeft: "max(2rem, calc((100vw - 1200px) / 2 + 2rem))" }}
            >
              <div className="w-full">
                {/* Progress pills */}
                <div className="flex items-center gap-3 mb-8">
                  <span className="text-xs" style={{ color: "#bbb" }}>
                    {active + 1} of {n}
                  </span>
                  <div className="flex gap-2 items-center">
                    {projects.map((_, i) => (
                      <motion.div key={i}
                        animate={{ width: i === active ? 28 : 8, background: i === active ? "#ededed" : "#333" }}
                        transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
                        style={{ height: 2, borderRadius: 2 }}
                      />
                    ))}
                  </div>
                </div>

                {/* All text blocks stacked; opacity + y driven by scroll */}
                <div className="relative" style={{ height: 360 }}>
                  {projects.map((p, i) => (
                    <ProjectText key={p.title} p={p} i={i} n={n}
                      progress={scrollYProgress} active={i === active} />
                  ))}
                </div>
              </div>
            </div>

            {/* Right: full-bleed product visual, no padding, no max-width */}
            <div
              className="w-full lg:w-[58%] relative overflow-hidden"
              style={{ borderLeft: "1px solid #1c1d22", background: "transparent" }}
            >
              {projects.map((p, i) => (
                <ProjectMockup key={p.title} p={p} i={i} n={n} progress={scrollYProgress} />
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export function ContactSection() {
  return (
      <section id="contact" tabIndex={-1} className="max-w-[1200px] mx-auto px-8 py-28 scroll-mt-14 focus:outline-none">
        <div className="grid grid-cols-1 lg:grid-cols-[45fr_55fr] gap-12 lg:gap-16">
          <div>
            <Reveal>
              <h2 className="text-[clamp(40px,5.5vw,58px)] leading-[1] tracking-[-0.025em]"
                style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic", fontWeight: 400 }}>
                Get in touch
              </h2>
            </Reveal>
            <FadeUp delay={0.1}>
              <p className="text-[15px] leading-[1.75] mt-8 max-w-[420px]" style={{ color: "#bbb" }}>
                RAG document Q&A. Websites and web apps. Mobile apps. Predictive models and dashboards. Workflow automation with make.com, n8n and Apps Script.
              </p>
            </FadeUp>
          </div>
          <FadeUp delay={0.1}>
            <ContactForm />
          </FadeUp>
        </div>
      </section>
  )
}

export function SiteFooter() {
  return (
      <footer className="max-w-[1200px] mx-auto px-8 py-16">
        <div className="flex items-start justify-between gap-8">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="" width={40} height={40} className="w-10 h-10 rounded-[10px] mb-5" />
            <p className="text-[28px] leading-none tracking-[-0.02em] mb-4"
              style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic", fontWeight: 400, color: "#ededed" }}>
              Let&apos;s work together.
            </p>
            <a href="mailto:kanishkpansari1217@gmail.com" className="text-[12px] transition-colors hover:text-[#ededed]" style={{ color: "#999" }}>
              kanishkpansari1217@gmail.com
            </a>
          </div>
          <div className="flex items-center gap-5 pt-1">
            <a href="https://github.com/Kanishk1217" target="_blank" rel="noopener noreferrer"
              className="transition-colors hover:text-[#ededed]" style={{ color: "#bbb" }} aria-label="GitHub">
              <SiGithub className="w-4 h-4" />
            </a>
            <a href="https://www.linkedin.com/in/kanishk-pansari-8b60a2356/" target="_blank" rel="noopener noreferrer"
              className="transition-colors hover:text-[#ededed]" style={{ color: "#bbb" }} aria-label="LinkedIn">
              <LinkedInIcon className="w-4 h-4" />
            </a>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-14 text-xs" style={{ color: "#ccc" }}>
          <p>© 2026 Kanishk Pansari</p>
          <Link href="/privacy" className="inline-flex items-center min-h-11 hover:text-white transition-colors">Privacy</Link>
          <Link href="/terms" className="inline-flex items-center min-h-11 hover:text-white transition-colors">Terms</Link>
        </div>
      </footer>
  )
}

export default function Home({ posts, section }: { posts: PostMeta[]; section?: string }) {
  const heroRef = useRef<HTMLElement>(null)
  // Clean paths like /about open the one long page scrolled to that section.
  useEffect(() => {
    if (!section) return
    const t = setTimeout(() => document.getElementById(section)?.scrollIntoView({ block: "start" }), 400)
    return () => clearTimeout(t)
  }, [section])
  const { scrollY } = useScroll()
  const heroTextY = useTransform(scrollY, [0, 700], [0, -90])
  const heroDashY = useTransform(scrollY, [0, 700], [0, -40])

  return (
    <MotionConfig reducedMotion="user">
    <div style={{ color: "#ededed", minHeight: "100vh", background: "#000" }}>
      <Nav />
      <main id="main" tabIndex={-1} className="focus:outline-none">

      {/* ══ HERO */}
      <section ref={heroRef} className="relative min-h-screen flex items-center pt-14">
        <div className="max-w-[1200px] mx-auto w-full px-8 grid grid-cols-1 lg:grid-cols-[58fr_42fr] gap-16 items-center py-24">
          <motion.div style={{ y: heroTextY }}>
            {/* Fixed: animate directly, not whileInView : above-fold content */}
            {/* One h1 for the name, split over two animated lines */}
            <h1 className="mb-14">
              <span className="block overflow-hidden mb-[-4px]">
                <motion.span className="block leading-[0.9] tracking-[-0.035em]"
                  initial={{ y: "106%" }} animate={{ y: "0%" }}
                  transition={{ duration: 0.88, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "clamp(66px, 9.5vw, 110px)", color: "#ffffff" }}>
                  Kanishk{" "}
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span className="block leading-[0.9] tracking-[-0.035em]"
                  initial={{ y: "106%" }} animate={{ y: "0%" }}
                  transition={{ duration: 0.88, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "clamp(66px, 9.5vw, 110px)", color: "#ffffff" }}>
                  Pansari
                </motion.span>
              </span>
            </h1>

            <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.48 }}
              className="text-[17px] leading-[1.68] max-w-[400px] mb-10" style={{ color: "#ccc" }}>
              AI engineer and{" "}
              <em style={{ color: "#fff", fontFamily: "var(--font-playfair)" }}>UI/UX designer</em>
              . I build RAG systems that answer from your documents, with the full-stack products around them, and I design every interface myself.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.6 }}
              className="flex gap-3 flex-wrap">
              <a href="/contact" onClick={e => goTo(e, "/contact")}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-medium cursor-pointer transition-all duration-200 hover:bg-[#e8e8e8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                style={{ background: "#fff", color: "#000", borderRadius: 3 }}>
                <Mail className="w-3.5 h-3.5" /> Get in touch
              </a>
              <a href="/work" onClick={e => goTo(e, "/work")}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-medium transition-all duration-200"
                style={{ border: "1px solid #1c1d22", color: "#ccc", borderRadius: 3 }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#333"; e.currentTarget.style.color = "#ededed" }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "#1c1d22"; e.currentTarget.style.color = "#ccc" }}>
                View Work <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </motion.div>
          </motion.div>

          <motion.div style={{ y: heroDashY }}
            initial={{ opacity: 0, x: 48 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.1, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}>
            <HeroInsightStream />
          </motion.div>
        </div>
      </section>

      {/* ══ MARQUEE */}
      <div className="overflow-hidden" style={{ borderBottom: "1px solid #111116" }}>
        <div className="flex py-3 marquee-track" style={{ width: "max-content", gap: 56 }}>
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="text-xs font-medium whitespace-nowrap" style={{ color: "#bbb" }}>{item}</span>
          ))}
        </div>
      </div>

      {/* ══ STATS */}
      <section className="max-w-[1200px] mx-auto px-8 py-28">
        <div className="grid grid-cols-2 md:grid-cols-4" style={{ border: "1px solid #1c1d22" }}>
          {[
            { to: 4, suffix: "", label: "AI tools shipped" },
            { to: 2, suffix: " wk", label: "average delivery" },
            { to: 500, suffix: "k+", label: "rows processed" },
            { to: 100, suffix: "%", label: "on-time delivery" },
          ].map((s, i) => (
            <FadeUp key={s.label} delay={i * 0.08}>
              <div className="px-8 py-10" style={{ background: "#000", borderRight: i < 3 ? "1px solid #1c1d22" : "none" }}>
                <p className="text-[clamp(32px,9vw,48px)] font-bold leading-none mb-2 tracking-[-0.02em]"
                  style={{ fontFamily: "var(--font-playfair)", color: "#ededed" }}>
                  <Counter to={s.to} suffix={s.suffix} />
                </p>
                <p className="text-xs font-medium " style={{ color: "#bbb" }}>{s.label}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ══ ABOUT */}
      <AboutSection />

      {/* ══ CAPABILITIES */}
      <CapabilitySection />

      {/* ══ WORK (scroll-scrubbed) */}
      <WorkSection />

      {/* ══ DESIGN WORK */}
      <DesignWorkSection />

            {/* ══ AUTOMATION (internal tools) */}
      <AutomationSection />

      {/* ══ CREDENTIALS */}
      <CredentialsSection />

      {/* ══ SERVICES */}
      <section id="services" className="max-w-[1200px] mx-auto px-8 py-28">
        <div className="flex items-end justify-between mb-20">
          <div>
            <Reveal>
              <h2 className="text-[clamp(40px,5.5vw,58px)] leading-[1] tracking-[-0.025em]"
                style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic", fontWeight: 400 }}>
                Services
              </h2>
            </Reveal>
          </div>
          <FadeUp>
            <Link href="/services" className="text-xs inline-flex items-center min-h-11 transition-colors hover:text-[#ededed]" style={{ color: "#999" }}>
              Full details →
            </Link>
          </FadeUp>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-4">
          <FadeUp>
            <SpotlightCard className="rounded-xl h-full min-h-[280px] flex flex-col justify-between p-8 transition-all duration-300"
              style={{ border: "1px solid #1c1d22", background: "transparent" }}>
              <div>
                <p className="text-xs font-medium mb-4" style={{ color: "#bbb" }}>{services[services.length - 1].timeline}</p>
                <h3 className="text-[26px] leading-[1.1] tracking-[-0.02em] mb-3"
                  style={{ fontFamily: "var(--font-playfair)", fontWeight: 400, color: "#ededed" }}>{services[services.length - 1].name}</h3>
                <p className="text-[22px] font-medium" style={{ color: "#ededed" }}>{services[services.length - 1].price}</p>
              </div>
              <a href={`mailto:kanishkpansari1217@gmail.com?subject=${encodeURIComponent(services[services.length - 1].subject)}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 self-start text-[13px] font-medium transition-colors hover:bg-[#e8e8e8]"
                style={{ background: "#fff", color: "#000", borderRadius: 3 }}>
                <Mail className="w-3.5 h-3.5" /> Get a Quote
              </a>
            </SpotlightCard>
          </FadeUp>
          <div className="flex flex-col gap-4">
            {services.slice(0, -1).map((s, i) => (
              <FadeUp key={s.name} delay={0.08 + i * 0.08}>
                <SpotlightCard className="rounded-xl flex flex-col justify-between p-6 transition-all duration-300"
                  style={{ border: "1px solid #1c1d22", background: "#000", minHeight: 132 }}>
                  <div>
                    <p className="text-xs font-medium mb-3" style={{ color: "#bbb" }}>{s.timeline}</p>
                    <h3 className="text-[17px] leading-snug tracking-[-0.01em] mb-2"
                      style={{ fontFamily: "var(--font-playfair)", fontWeight: 400, color: "#ededed" }}>{s.name}</h3>
                    <p className="text-[13px]" style={{ color: "#aaa" }}>{s.price}</p>
                  </div>
                </SpotlightCard>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ══ WRITING */}
      <section id="articles" className="max-w-[1200px] mx-auto px-8 py-28">
        <div className="flex items-end justify-between mb-20">
          <div>
            <Reveal>
              <h2 className="text-[clamp(40px,5.5vw,58px)] leading-[1] tracking-[-0.025em]"
                style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic", fontWeight: 400 }}>
                Writing
              </h2>
            </Reveal>
          </div>
          <FadeUp>
            <Link href="/blog" className="text-xs inline-flex items-center min-h-11 transition-colors hover:text-[#ededed]" style={{ color: "#999" }}>All posts →</Link>
          </FadeUp>
        </div>
        <div style={{ borderTop: "1px solid #1c1d22" }}>
          {posts.slice(0, 6).map((post, i) => (
            <motion.a key={post.slug} href={`/blog/${post.slug}`}
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="group flex items-center justify-between py-5 transition-all duration-200"
              style={{ borderBottom: "1px solid #1c1d22" }}
              onMouseEnter={e => { e.currentTarget.style.paddingLeft = "8px" }}
              onMouseLeave={e => { e.currentTarget.style.paddingLeft = "0px" }}>
              <div className="flex items-baseline gap-8 flex-1 min-w-0">
                <span className="text-xs flex-shrink-0" style={{ color: "#bbb" }}>
                  {new Date(post.date).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
                </span>
                <span className="text-[14px] font-medium leading-snug truncate transition-colors duration-200 group-hover:text-white" style={{ color: "#aaa" }}>
                  {post.title}
                </span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 flex-shrink-0 ml-4 transition-all duration-200 opacity-0 group-hover:opacity-100 group-hover:translate-x-1" style={{ color: "#bbb" }} />
            </motion.a>
          ))}
        </div>
      </section>

      <ContactSection />

      {/* ══ FOOTER */}
      </main>

      <SiteFooter />
    </div>
    </MotionConfig>
  )
}
