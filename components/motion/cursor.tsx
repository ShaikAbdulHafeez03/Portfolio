"use client"

import { useEffect, useRef } from "react"
import { gsap, prefersReducedMotion } from "@/lib/gsap"

/**
 * A hairline ring trailing the pointer. Never replaces the system cursor, so
 * nothing becomes unclickable if it fails.
 */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null)
  const dot = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (prefersReducedMotion()) return
    if (!window.matchMedia("(pointer: fine)").matches) return

    const ringEl = ring.current
    const dotEl = dot.current
    if (!ringEl || !dotEl) return

    gsap.set([ringEl, dotEl], { xPercent: -50, yPercent: -50, opacity: 0 })

    const xRing = gsap.quickTo(ringEl, "x", { duration: 0.5, ease: "power3.out" })
    const yRing = gsap.quickTo(ringEl, "y", { duration: 0.5, ease: "power3.out" })
    const xDot = gsap.quickTo(dotEl, "x", { duration: 0.12, ease: "power3.out" })
    const yDot = gsap.quickTo(dotEl, "y", { duration: 0.12, ease: "power3.out" })

    let shown = false
    const onMove = (event: PointerEvent) => {
      if (!shown) {
        shown = true
        gsap.to([ringEl, dotEl], { opacity: 1, duration: 0.4 })
      }
      xRing(event.clientX)
      yRing(event.clientY)
      xDot(event.clientX)
      yDot(event.clientY)

      const interactive = (event.target as HTMLElement | null)?.closest?.(
        "a, button, summary, [role='button'], input, textarea",
      )
      gsap.to(ringEl, {
        scale: interactive ? 2.1 : 1,
        borderColor: interactive ? "var(--signal)" : "var(--rule)",
        duration: 0.45,
        ease: "ink",
      })
    }

    const onLeave = () => {
      shown = false
      gsap.to([ringEl, dotEl], { opacity: 0, duration: 0.25 })
    }

    window.addEventListener("pointermove", onMove, { passive: true })
    document.addEventListener("pointerleave", onLeave)
    return () => {
      window.removeEventListener("pointermove", onMove)
      document.removeEventListener("pointerleave", onLeave)
    }
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70] hidden md:block">
      <div
        ref={ring}
        className="absolute left-0 top-0 h-8 w-8 rounded-full border opacity-0"
        style={{ borderColor: "var(--rule)" }}
      />
      <div
        ref={dot}
        className="absolute left-0 top-0 h-1 w-1 rounded-full opacity-0"
        style={{ background: "var(--signal)" }}
      />
    </div>
  )
}
