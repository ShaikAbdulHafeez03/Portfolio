"use client"

import { useRef } from "react"
import { profile } from "@/lib/profile"
import { RevealText } from "@/components/motion/reveal-text"
import { Reveal } from "@/components/motion/reveal"
import { Magnetic } from "@/components/motion/magnetic"
import { Parallax } from "@/components/motion/parallax"
import { gsap, prefersReducedMotion } from "@/lib/gsap"

const details = [
  { label: "Email", value: profile.contact.email, href: `mailto:${profile.contact.email}` },
  { label: "Phone", value: profile.contact.phone, href: `tel:${profile.contact.phone.replaceAll(" ", "")}` },
  { label: "GitHub", value: "ShaikAbdulHafeez03", href: profile.contact.github },
  { label: "LinkedIn", value: "shaik-abdul-hafeez", href: profile.contact.linkedin },
  { label: "Studio", value: "strophic.in", href: profile.contact.strophic },
  { label: "Located", value: profile.location },
]

export function ContactCard() {
  const emailRef = useRef<HTMLSpanElement>(null)

  const scrambleEmail = () => {
    const el = emailRef.current
    if (!el || prefersReducedMotion()) return
    gsap.to(el, {
      duration: 0.75,
      scrambleText: { text: profile.contact.email, chars: "01@./_-", speed: 0.7 },
    })
  }

  return (
    <section id="contact" className="border-t border-rule">
      <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-8 md:py-28">
        <div className="index-mark">
          <b>07</b>
          <span aria-hidden="true">/</span>
          <span>Contact</span>
        </div>

        <Parallax speed={0.08}>
          <RevealText as="h2" className="display mt-10 text-[clamp(2.5rem,9vw,8rem)]">
            Let&rsquo;s build something
            <br />
            that <em className="display-italic text-signal">ships</em>.
          </RevealText>
        </Parallax>

        <div className="mt-12 grid gap-10 border-t border-rule pt-10 md:mt-14 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
              An AI integration, an agentic system, or a product idea that has been sitting in a
              notes app for six months. I&rsquo;m happy to talk through any of it. Reach me
              directly, or take a look at what I&rsquo;ve been building.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a
                  href={`mailto:${profile.contact.email}`}
                  onMouseEnter={scrambleEmail}
                  className="inline-flex items-center gap-3 bg-foreground px-6 py-4 text-background transition-colors hover:bg-signal hover:text-signal-ink"
                >
                  <span className="font-mono text-sm" ref={emailRef}>
                    {profile.contact.email}
                  </span>
                  <span aria-hidden="true">↗</span>
                </a>
              </Magnetic>
              <Magnetic strength={0.25}>
                <a
                  href={profile.contact.strophic}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-rule px-6 py-4 transition-colors hover:border-foreground"
                >
                  <span className="meta">See Strophic</span>
                </a>
              </Magnetic>
            </div>
          </div>

          <Reveal stagger={0.06} className="grid grid-cols-2 gap-px self-start bg-rule md:col-span-7">
            {details.map((item) => {
              const content = (
                <>
                  <span className="meta ink-invert block text-muted-foreground">{item.label}</span>
                  <span className="mt-2 block truncate font-mono text-sm">{item.value}</span>
                </>
              )
              return item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="plate plate-fill block border-0 p-6"
                >
                  {content}
                </a>
              ) : (
                <div key={item.label} className="plate block border-0 p-6">
                  {content}
                </div>
              )
            })}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
