"use client"

import { useEffect, useState } from "react"
import { MOTION_KEY, motionPreference, systemPrefersReducedMotion } from "@/lib/gsap"

const DISMISS_KEY = "motion-prompt-dismissed"

/**
 * Offers the quiet version to visitors whose system asks for reduced motion.
 *
 * The site runs its animation by default for everyone, so this is the escape
 * hatch for the people the OS setting exists to protect: it tells them the
 * animation is on, gives them one click to stop it, and then stays out of the
 * way for good.
 */
export function MotionPrompt() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    // Only for people who have not already chosen for themselves.
    if (motionPreference() !== "system" || !systemPrefersReducedMotion()) return
    try {
      if (sessionStorage.getItem(DISMISS_KEY) === "1") return
    } catch {}
    const id = setTimeout(() => setShow(true), 900)
    return () => clearTimeout(id)
  }, [])

  const dismiss = () => {
    try {
      sessionStorage.setItem(DISMISS_KEY, "1")
    } catch {}
    setShow(false)
  }

  const disable = () => {
    try {
      localStorage.setItem(MOTION_KEY, "off")
    } catch {}
    window.location.reload()
  }

  if (!show) return null

  return (
    <div className="fixed bottom-5 left-5 z-[65] max-w-[min(22rem,calc(100vw-2.5rem))] border border-rule bg-card p-5 shadow-lg">
      <p className="meta text-signal">This site animates</p>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Your system asks for reduced motion. This page uses scroll animation and a 3D hero anyway.
        You can switch them off just for this site.
      </p>
      <div className="mt-5 flex items-center gap-2">
        <button
          type="button"
          onClick={disable}
          className="meta bg-foreground px-4 py-2.5 text-background transition-colors hover:bg-signal hover:text-signal-ink"
        >
          Turn off motion
        </button>
        <button
          type="button"
          onClick={dismiss}
          className="meta border border-rule px-4 py-2.5 text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
        >
          Keep it on
        </button>
      </div>
    </div>
  )
}
