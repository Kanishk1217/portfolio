import type { Metadata } from "next"
import LegalPage from "@/components/legal-page"

export const metadata: Metadata = {
  title: "Terms of Use | Kanishk Pansari",
  description: "Plain-language terms for using this portfolio site, its content, and its service quotes.",
  alternates: { canonical: "/terms" },
}

export default function Terms() {
  return (
    <LegalPage
      title="Terms of Use"
      updated="17 December 2026"
      intro="These terms cover use of this portfolio website. A paid project has its own agreement, agreed in writing before work starts."
      sections={[
        { h: "The content", p: [
          "The text, design and code samples on this site are mine unless marked otherwise. You may link to it and quote short passages with credit. Please do not copy the site or its articles wholesale.",
        ] },
        { h: "Project examples", p: [
          "Some work shown here was built for clients under confidentiality. Names and identifying details are removed, and the screens are illustrations of the work, not live products. Where a demo is live, it is a demo.",
        ] },
        { h: "Services and prices", p: [
          "Prices on the services page are starting ranges, not offers. A fixed quote, scope and timeline are agreed by email before any work begins, and the price in that agreement applies.",
        ] },
        { h: "No warranty", p: [
          "The site and the articles are provided as they are. I try to keep them accurate, but I do not promise they are free of errors, and nothing here is professional advice for your situation.",
        ] },
        { h: "Liability", p: [
          "To the extent the law allows, I am not liable for losses that come from using this website. This does not limit anything the law says cannot be limited.",
        ] },
        { h: "Governing law", p: [
          "These terms are governed by the laws of India, and the courts of Ahmedabad have jurisdiction over any dispute.",
        ] },
        { h: "Contact", p: [
          "Questions about these terms: kanishkpansari1217@gmail.com.",
        ] },
      ]}
    />
  )
}
