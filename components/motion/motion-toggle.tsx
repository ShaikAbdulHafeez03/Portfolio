"use client"

import { useEffect, useState } from "react"
import { MOTION_KEY, motionPreference, systemPrefersReducedMotion, type MotionPref } from "@/lib/gsap"
import { cn } from "@/lib/utils"

/**
 * Turns the site's animation on or off. Timelines are built once at mount, so
 * applying a change means a reload rather than rebuilding every trigger.
 */
export function MotionToggle({ className }: { className?: string }) {
  const [pref, setPref] = useState<MotionPref>("system")
  const [systemReduced, setSystemReduced] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setPref(motionPreference())
    setSystemReduced(systemPrefersReducedMotion())
    setMounted(true)
  }, [])

  const motionOn = pref === "on" || (pref === "system" && !systemReduced)

  const toggle = () => {
    const next: MotionPref = motionOn ? "off" : "on"
    try {
      localStorage.setItem(MOTION_KEY, next)
    } catch {}
    window.location.reload()
  }

  if (!mounted) {
    return <span className={cn("inline-block h-9 w-9", className)} aria-hidden="true" />
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={motionOn}
      title={
        motionOn
          ? "Turn animation off"
          : systemReduced
            ? "Your system asks for reduced motion. Turn animation on anyway."
            : "Turn animation on"
      }
      className={cn(
        "group inline-flex h-9 w-9 items-center justify-center border border-rule text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background",
        className,
      )}
    >
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        aria-hidden="true"
      >
        {motionOn ? (
          // A travelling wave: motion is running.
          <path d="M2 12c2.5-6 5-6 7.5 0s5 6 7.5 0 5-6 5 0" />
        ) : (
          // A flat line: motion is held still.
          <path d="M2 12h20" />
        )}
      </svg>
      <span className="sr-only">{motionOn ? "Turn animation off" : "Turn animation on"}</span>
    </button>
  )
}
