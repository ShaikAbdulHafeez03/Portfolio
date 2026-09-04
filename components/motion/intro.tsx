"use client"

import { useEffect, useRef, useState } from "react"
import { gsap, prefersReducedMotion } from "@/lib/gsap"

const KEY = "intro-played"

/** Seconds the curtain occupies the screen, counter plus panel lift. */
export const INTRO_DURATION = 2.05

/**
 * Whether the curtain will play for this page view, decided once and cached.
 *
 * Both the curtain and the hero read this, and they must agree: the hero times
 * its opening against the answer, so a value that changed between the two
 * reads would either reveal the hero behind the curtain or leave it hidden
 * after the curtain lifts. Caching also keeps the answer stable across React's
 * double-invoked effects in development.
 */
let willPlay: boolean | null = null

export function introWillPlay() {
  if (willPlay !== null) return willPlay
  if (typeof window === "undefined") return false
  try {
    willPlay = !prefersReducedMotion() && sessionStorage.getItem(KEY) !== "1"
  } catch {
    willPlay = !prefersReducedMotion()
  }
  return willPlay
}

/** A four-panel curtain over a counting index. Plays once per tab session. */
export function Intro() {
  const [active, setActive] = useState(false)
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!introWillPlay()) return
    try {
      sessionStorage.setItem(KEY, "1")
    } catch {}
    document.documentElement.classList.add("intro-lock")
    setActive(true)
  }, [])

  useEffect(() => {
    if (!active || !root.current) return

    const ctx = gsap.context(() => {
      const value = { n: 0 }
      const tl = gsap.timeline({
        onComplete: () => {
          document.documentElement.classList.remove("intro-lock")
          setActive(false)
        },
      })

      tl.to(value, {
        n: 100,
        duration: 1.05,
        ease: "power2.inOut",
        onUpdate: () => {
          const el = root.current?.querySelector(".intro-count")
          if (el) el.textContent = String(Math.round(value.n)).padStart(3, "0")
        },
      })
        .to(".intro-meta", { opacity: 0, duration: 0.3, ease: "power2.in" }, "-=0.1")
        .to(".intro-panel", { yPercent: -100, duration: 1, stagger: 0.06, ease: "ink" }, "-=0.15")
    }, root)

    return () => {
      ctx.revert()
      document.documentElement.classList.remove("intro-lock")
    }
  }, [active])

  if (!active) return null

  return (
    <div ref={root} className="fixed inset-0 z-[100]" aria-hidden="true">
      <div className="absolute inset-0 flex">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="intro-panel h-full flex-1 bg-paper" />
        ))}
      </div>
      <div className="intro-meta absolute inset-0 flex items-end justify-between p-6 md:p-10">
        <span className="meta text-muted-foreground">Shaik Abdul Hafeez · Index</span>
        <span className="intro-count display text-6xl tabular-nums md:text-8xl">000</span>
      </div>
    </div>
  )
}
