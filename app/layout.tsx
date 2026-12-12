import type React from "react"
import type { Metadata, Viewport } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Instrument_Serif } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { SmoothScroll } from "@/components/motion/smooth-scroll"
import { Cursor } from "@/components/motion/cursor"
import { Intro } from "@/components/motion/intro"
import { MotionPrompt } from "@/components/motion/motion-prompt"
import { PostHogProvider } from "@/components/posthog-provider"

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio.shaikabdulhafeez.link"),
  title: {
    default: "Shaik Abdul Hafeez · AI Engineer",
    template: "%s · Shaik Abdul Hafeez",
  },
  description:
    "AI engineer building agentic systems, RAG pipelines and production LLM applications. Strophic is my workshop for exploring ideas and shipping the ones that hold up.",
  openGraph: {
    title: "Shaik Abdul Hafeez · AI Engineer",
    description:
      "Agentic AI systems, RAG pipelines and production LLM applications, plus whatever I am currently taking apart at Strophic.",
    type: "website",
  },
}

export const viewport: Viewport = {
  themeColor: "#171614",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Content is hidden pre-animation; without JS it must never stay hidden. */}
        <noscript>
          <style>{`.opacity-0{opacity:1 !important}`}</style>
        </noscript>
      </head>
      <body
        className={`grain font-sans antialiased ${GeistSans.variable} ${GeistMono.variable} ${display.variable}`}
      >
        <script
          dangerouslySetInnerHTML={{
            __html: `
            try {
              var el = document.documentElement;
              // Dark unless the visitor has chosen light here before. The
              // system preference is deliberately not consulted.
              var s = localStorage.getItem('theme');
              if (s !== 'light') el.classList.add('dark'); else el.classList.remove('dark');

              // Must match prefersReducedMotion() in lib/gsap.ts, and must run
              // before paint: the animated sections lay out differently when
              // motion is off, and flipping that after first paint would jump.
              // On unless explicitly turned off, system preference included.
              var mp = localStorage.getItem('motion-pref');
              if (mp !== 'off') el.classList.add('motion'); else el.classList.remove('motion');
            } catch (e) {}
          `,
          }}
        />
        <Intro />
        <MotionPrompt />
        <SmoothScroll />
        <Cursor />
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
        >
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
        <Analytics />
        <PostHogProvider />
      </body>
    </html>
  )
}
