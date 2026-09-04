"use client"

import Link from "next/link"
import { useEffect, useRef } from "react"
import dynamic from "next/dynamic"
import { Github, Linkedin, Mail } from "lucide-react"
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap"
import { useGsap } from "@/hooks/use-gsap"
import { useMediaQuery } from "@/hooks/use-media-query"
import { INTRO_DURATION, introWillPlay } from "@/components/motion/intro"
import { Magnetic } from "@/components/motion/magnetic"
import { profile } from "@/lib/profile"

// Loaded lazily: three.js is large and the hero must paint without it.
const InkField = dynamic(() => import("@/components/motion/ink-field").then((m) => m.InkField), {
  ssr: false,
})

const links = [
  { label: "GitHub", href: profile.contact.github, Icon: Github },
  { label: "LinkedIn", href: profile.contact.linkedin, Icon: Linkedin },
  { label: "Email", href: `mailto:${profile.contact.email}`, Icon: Mail },
]

export function Hero() {
  const roleRef = useRef<HTMLSpanElement>(null)
  // The mask follows the breakpoint: centred on a phone, left when wider.
  const isDesktop = useMediaQuery("(min-width: 768px)")

  const heroMask = isDesktop
    ? "radial-gradient(42% 52% at 32% 50%, black 18%, rgba(0,0,0,0.45) 56%, transparent 84%)"
    : "radial-gradient(58% 34% at 50% 44%, black 12%, rgba(0,0,0,0.4) 54%, transparent 82%)"

  const scope = useGsap<HTMLElement>(() => {
    const el = scope.current
    if (!el || prefersReducedMotion()) {
      gsap.set(".hero-fade, .hero-line", { opacity: 1, yPercent: 0, clearProps: "transform" })
      return
    }

    // From values are explicit so the first painted frame is already correct.
    const delay = introWillPlay() ? INTRO_DURATION - 0.5 : 0.15

    gsap
      .timeline({ delay })
      .fromTo(
        ".hero-line",
        { yPercent: 115 },
        { yPercent: 0, duration: 1.35, stagger: 0.11, ease: "ink" },
        0.15,
      )
      .fromTo(
        ".hero-fade",
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.08, ease: "ink" },
        0.6,
      )

    gsap.to(".hero-title", {
      yPercent: -22,
      ease: "none",
      scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.6 },
    })
    gsap.to(".hero-aside", {
      yPercent: -8,
      opacity: 0.25,
      ease: "none",
      scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.6 },
    })
  }, [])

  useEffect(() => {
    const el = roleRef.current
    if (!el) return

    if (prefersReducedMotion()) {
      el.textContent = profile.roles[0]
      return
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, delay: 1.4 })
      profile.roles.forEach((role) => {
        tl.to(el, {
          duration: 0.9,
          scrambleText: { text: role, chars: "01/\\|<>_+", speed: 0.5, revealDelay: 0.15 },
        }).to({}, { duration: 1.9 })
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={scope}
      id="top"
      className="relative flex min-h-svh flex-col justify-between overflow-hidden pt-14"
    >
      {/* Faded out before the copy so it never sits on anything you must read. */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-full"
        style={{
          maskImage: heroMask,
          WebkitMaskImage: heroMask,
        }}
      >
        <InkField />
      </div>

      <div className="relative mx-auto grid w-full max-w-[1400px] flex-1 grid-cols-1 content-center gap-10 px-5 py-16 md:grid-cols-12 md:gap-8 md:px-8">
        <div className="md:col-span-8">
          <p className="hero-fade index-mark mb-8">
            <b>001</b>
            <span>/</span>
            <span>Portfolio · {new Date().getFullYear()}</span>
          </p>

          <h1 className="hero-title display text-[clamp(3rem,12vw,10.5rem)]">
            <span className="split-mask">
              <span className="hero-line block">Shaik Abdul</span>
            </span>
            <span className="split-mask">
              <span className="hero-line block">
                Hafeez<span className="text-signal">.</span>
              </span>
            </span>
          </h1>

          <div className="hero-fade mt-9 flex flex-wrap items-baseline gap-x-4 gap-y-2 border-t border-rule pt-5">
            <span className="meta text-muted-foreground">Currently</span>
            <span
              ref={roleRef}
              className="font-mono text-lg tracking-tight md:text-2xl"
              aria-label={profile.roles.join(", ")}
            >
              {profile.roles[0]}
            </span>
          </div>
        </div>

        <aside className="hero-aside md:col-span-4 md:border-l md:border-rule md:pl-8">
          <p className="hero-fade max-w-md text-pretty text-[0.95rem] leading-relaxed text-muted-foreground">
            I build agentic AI systems, RAG pipelines and full-stack products, and I take them all
            the way from a rough prototype to something running in production.{" "}
            <a
              href={profile.contact.strophic}
              target="_blank"
              rel="noreferrer"
              className="link-wipe text-foreground"
            >
              Strophic
            </a>{" "}
            is my workshop, where the tinkering goes.
          </p>

          <div className="hero-fade mt-8 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a
                href="#approach"
                className="inline-flex items-center gap-3 bg-foreground px-6 py-3.5 text-background transition-colors hover:bg-signal hover:text-signal-ink"
              >
                <span className="meta">Enter the index</span>
                <span aria-hidden="true">↓</span>
              </a>
            </Magnetic>
            <Magnetic strength={0.25}>
              <Link
                href="/resume"
                className="inline-flex items-center gap-2 border border-rule px-6 py-3.5 transition-colors hover:border-foreground"
              >
                <span className="meta">Résumé</span>
              </Link>
            </Magnetic>
          </div>

          <dl className="hero-fade mt-10 grid grid-cols-2 gap-y-5 border-t border-rule pt-6">
            <div>
              <dt className="meta text-muted-foreground">Based in</dt>
              <dd className="mt-1.5 text-sm">{profile.location}</dd>
            </div>
            <div>
              <dt className="meta text-muted-foreground">Status</dt>
              <dd className="mt-1.5 flex items-center gap-2 text-sm">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-70" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-signal" />
                </span>
                Always exploring
              </dd>
            </div>
          </dl>
        </aside>
      </div>

      {/* Foot strip */}
      <div className="hero-fade relative border-t border-rule">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-5 py-4 md:px-8">
          <span className="meta text-muted-foreground">Scroll</span>
          <div className="flex items-center gap-2">
            {links.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                title={label}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel="noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center border border-rule text-muted-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
