import type { Metadata } from "next"
import { Instrument_Sans, JetBrains_Mono, Playfair_Display } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

const sans = Instrument_Sans({ variable: "--font-instrument", subsets: ["latin"], weight: ["400", "500", "600", "700"] })
const mono = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], weight: ["400", "500"] })
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"], weight: ["400", "500", "700"], style: ["normal", "italic"] })

export const metadata: Metadata = {
  metadataBase: new URL("https://kanishk-portfolio.pages.dev"),
  title: { default: "Kanishk Pansari: AI Engineer and UI/UX Designer", template: "%s" },
  description: "Kanishk Pansari is an AI engineer and UI/UX designer in Ahmedabad, India. RAG systems on AWS, full-stack and mobile apps, plus website and product design.",
  applicationName: "Kanishk Pansari",
  authors: [{ name: "Kanishk Pansari", url: "https://kanishk-portfolio.pages.dev" }],
  creator: "Kanishk Pansari",
  keywords: ["Kanishk Pansari", "Kanishk Pansari portfolio", "AI engineer", "RAG engineer", "full-stack developer", "AI engineer Ahmedabad", "UI/UX designer", "web designer Ahmedabad"],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" } },
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }, { url: "/favicon.ico", sizes: "48x48" }], apple: "/apple-icon.png" },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${mono.variable} ${playfair.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <div className="scroll-progress" aria-hidden="true" />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
