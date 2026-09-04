"use client"

import { useEffect } from "react"
import Lenis from "lenis"
import { gsap, ScrollTrigger, prefersReducedMotion, refreshScrollTriggers } from "@/lib/gsap"

let lenisInstance: Lenis | null = null

/** Scroll to an element or offset through Lenis, falling back to native. */
export function scrollTo(target: string | number, offset = 0) {
  if (lenisInstance) {
    lenisInstance.scrollTo(target, { offset, duration: 1.4 })
    return
  }
  if (typeof target === "string") {
    document.querySelector(target)?.scrollIntoView({ behavior: "smooth" })
  } else {
    window.scrollTo({ top: target, behavior: "smooth" })
  }
}

/**
 * Drives Lenis from GSAP's ticker so smooth scrolling and every ScrollTrigger
 * advance on the same frame — running them on separate rAF loops is what makes
 * pinned sections judder.
 */
export function SmoothScroll() {
  // Triggers are measured as their components mount, before webfonts reflow
  // the text and before the projects gallery inserts its pin-spacer. Anything
  // below the gallery ends up measured a pin-height too high, so re-measure
  // once the page has actually settled.
  useEffect(() => {
    let raf = 0
    const refresh = () => {
      raf = requestAnimationFrame(() => refreshScrollTriggers())
    }
    document.fonts.ready.then(refresh)
    window.addEventListener("load", refresh)
    window.addEventListener("resize", refresh)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("load", refresh)
      window.removeEventListener("resize", refresh)
    }
  }, [])

  useEffect(() => {
    if (prefersReducedMotion()) return

    // `lerp` is the fraction of the remaining distance covered each frame, so
    // a smaller number keeps gliding for longer after the wheel stops instead
    // of arriving abruptly. `duration` is not passed: Lenis uses one mode or
    // the other, and setting both makes the easing curve ambiguous.
    // Touch is left to the platform, which already has its own momentum.
    const lenis = new Lenis({
      lerp: 0.075,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.5,
      smoothWheel: true,
    })
    lenisInstance = lenis

    lenis.on("scroll", ScrollTrigger.update)

    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    // Route in-page anchors through Lenis instead of the browser's jump.
    const onClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement | null)?.closest?.("a")
      if (!link) return
      const href = link.getAttribute("href")
      if (!href) return
      const hash = href.startsWith("#") ? href : href.startsWith("/#") ? href.slice(1) : null
      if (!hash || hash === "#") return
      const el = document.querySelector(hash)
      if (!el) return
      event.preventDefault()
      lenis.scrollTo(el as HTMLElement, { offset: -72, duration: 1.4 })
      history.replaceState(null, "", hash)
    }
    document.addEventListener("click", onClick)

    return () => {
      document.removeEventListener("click", onClick)
      gsap.ticker.remove(tick)
      gsap.ticker.lagSmoothing(500, 33)
      lenis.destroy()
      lenisInstance = null
    }
  }, [])

  return null
}
