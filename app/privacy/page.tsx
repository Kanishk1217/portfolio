import type { Metadata } from "next"
import LegalPage from "@/components/legal-page"

export const metadata: Metadata = {
  title: "Privacy Policy | Kanishk Pansari",
  description: "What this portfolio collects when you send a message, why, where it is stored, and how to have it deleted.",
  alternates: { canonical: "/privacy" },
}

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="17 December 2026"
      intro="This site is a personal portfolio. It collects as little as possible, and only when you choose to send a message."
      sections={[
        { h: "What I collect", p: [
          "Only what you type into the contact form: your email address or phone number, an optional service you are interested in, and nothing else. The site has no accounts, no tracking pixels and no advertising.",
          "To limit spam, the server counts messages per visitor using a salted hash of your IP address. The IP address itself is not stored.",
        ] },
        { h: "Cookies and local storage", p: [
          "The site sets no tracking cookies. Your browser may keep a small local setting for the colour theme. Nothing in it identifies you.",
        ] },
        { h: "How it is used", p: [
          "Your details are used to reply to your message and to discuss the work you asked about. They are not sold, and they are not used for marketing lists.",
        ] },
        { h: "Where it is stored", p: [
          "A message is saved in a database on Supabase and emailed to me through Resend. The site itself is hosted on Cloudflare Pages. These providers process the data on my behalf to run the form.",
        ] },
        { h: "How long I keep it", p: [
          "Until the enquiry is finished, and no longer than I need it for the work. You can ask me to delete your message at any time.",
        ] },
        { h: "Your choices", p: [
          "To see, correct or delete what I hold about you, email kanishkpansari1217@gmail.com from the address you used and I will act on it.",
        ] },
        { h: "Changes", p: [
          "If this policy changes, the date at the top changes with it.",
        ] },
      ]}
    />
  )
}
