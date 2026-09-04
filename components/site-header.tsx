"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap"
import { useGsap } from "@/hooks/use-gsap"
import ThemeToggle from "@/components/theme-toggle"
import { MotionToggle } from "@/components/motion/motion-toggle"
import { cn } from "@/lib/utils"

// Absolute so the nav also works from /resume, where these sections do not
// exist: the smooth-scroll handler only intercepts a hash it can find on the
// current page, and otherwise lets the router navigate home to it.
export const navItems = [
  { href: "/#approach", label: "Approach", index: "01" },
  { href: "/#experience", label: "Experience", index: "02" },
  { href: "/#projects", label: "Projects", index: "03" },
  { href: "/#work", label: "Client Work", index: "04" },
  { href: "/#stack", label: "Stack", index: "05" },
  { href: "/#archive", label: "Archive", index: "06" },
  { href: "/#contact", label: "Contact", index: "07" },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string | null>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  const scope = useGsap<HTMLElement>(() => {
    const el = scope.current
    if (!el) return

    // Hide on scroll down, bring back on scroll up — the nav gets out of the
    // way while reading and returns the moment you look for it. This one is
    // pure motion, so it is the only part reduced motion opts out of; the
    // progress rule and the section indicator are scroll *information* and
    // stay for everyone.
    if (!prefersReducedMotion()) {
      const show = gsap.quickTo(el, "yPercent", { duration: 0.5, ease: "ink" })
      ScrollTrigger.create({
        start: "top -120",
        end: "max",
        onUpdate: (self) => show(self.direction === 1 && self.scroll() > 240 ? -101 : 0),
      })
    }

    // Progress rule across the foot of the bar.
    gsap.fromTo(
      ".header-progress",
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
      },
    )

    // Which section am I in? The deepest one whose top has crossed the reading
    // line. Deriving it from a single measurement beats one trigger per
    // section: those leave gaps between sections where nothing is active, and
    // the last section's range ends before the page does.
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: () => {
        const line = window.innerHeight * 0.42
        let current: string | null = null
        for (const item of navItems) {
          // hrefs are page-absolute ("/#projects"); the selector is the hash.
          const target = document.querySelector(item.href.slice(1))
          if (target && target.getBoundingClientRect().top <= line) current = item.href
        }
        setActive(current)
      },
    })
  }, [])

  // Menu open/close choreography.
  useEffect(() => {
    const el = menuRef.current
    if (!el) return

    // The panel's resting state is clipped as well as transparent, so reduced
    // motion has to open the clip too — fading alone leaves it invisible.
    if (prefersReducedMotion()) {
      gsap.set(el, {
        autoAlpha: open ? 1 : 0,
        clipPath: open ? "inset(0% 0% 0% 0%)" : "inset(0% 0% 100% 0%)",
      })
      return
    }

    const ctx = gsap.context(() => {
      if (open) {
        gsap
          .timeline()
          .set(el, { autoAlpha: 1 })
          .fromTo(el, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8 })
          .fromTo(
            ".menu-line",
            { yPercent: 110, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.06 },
            "-=0.5",
          )
      } else {
        gsap.to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.55, onComplete: () => gsap.set(el, { autoAlpha: 0 }) })
      }
    }, el)

    return () => ctx.revert()
  }, [open])

  // Close on Escape, and hold the page still behind an open menu.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    document.documentElement.classList.toggle("menu-lock", open)
    return () => {
      window.removeEventListener("keydown", onKey)
      document.documentElement.classList.remove("menu-lock")
    }
  }, [open])

  return (
    <>
      <header
        ref={scope}
        className="fixed inset-x-0 top-0 z-50 border-b border-rule bg-paper/80 backdrop-blur-md"
      >
        <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between gap-6 px-5 md:px-8">
          <Link href="/" className="group flex items-baseline gap-3" aria-label="Home">
            <span className="text-[0.95rem] tracking-tight">
              Shaik <span className="display-italic text-signal">Hafeez</span>
            </span>
            <span className="meta hidden text-muted-foreground sm:inline">AI Engineer</span>
          </Link>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "meta link-wipe transition-colors",
                  active === item.href ? "text-signal" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/resume"
              className="meta hidden border border-rule px-3 py-2 transition-colors hover:border-foreground hover:bg-foreground hover:text-background sm:inline-block"
            >
              Résumé
            </Link>
            <MotionToggle />
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-9 w-9 items-center justify-center border border-rule transition-colors hover:border-foreground md:hidden"
            >
              <span className="relative block h-3 w-4">
                <span
                  className={cn(
                    "absolute left-0 top-0 h-px w-4 bg-current transition-transform duration-300",
                    open && "translate-y-[6px] rotate-45",
                  )}
                />
                <span
                  className={cn(
                    "absolute bottom-0 left-0 h-px w-4 bg-current transition-transform duration-300",
                    open && "-translate-y-[6px] -rotate-45",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
        <div className="header-progress h-px origin-left scale-x-0 bg-signal" aria-hidden="true" />
      </header>

      {/* Mobile menu */}
      <div
        ref={menuRef}
        className="invisible fixed inset-0 z-40 bg-paper opacity-0 md:hidden"
        style={{ clipPath: "inset(0% 0% 100% 0%)" }}
      >
        <div className="flex h-full flex-col justify-between px-5 pb-10 pt-24">
          <nav className="flex flex-col" aria-label="Mobile">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="group flex items-baseline gap-4 border-b border-rule py-5"
              >
                <span className="meta text-signal">{item.index}</span>
                <span className="menu-line display text-4xl">{item.label}</span>
              </Link>
            ))}
            <Link
              href="/resume"
              onClick={() => setOpen(false)}
              className="group flex items-baseline gap-4 border-b border-rule py-5"
            >
              <span className="meta text-signal">08</span>
              <span className="menu-line display text-4xl">Résumé</span>
            </Link>
          </nav>
          <p className="meta text-muted-foreground">Hyderabad, IN · Always exploring</p>
        </div>
      </div>
    </>
  )
}
