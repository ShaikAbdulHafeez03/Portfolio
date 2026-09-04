"use client"

import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin"
import { CustomEase } from "gsap/CustomEase"
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin"

let registered = false

if (typeof window !== "undefined" && !registered) {
  gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, CustomEase, ScrambleTextPlugin)

  // The single easing curve the whole site moves on: a long, decelerating
  // settle. Everything reads as one hand when it shares an ease.
  CustomEase.create("ink", "M0,0 C0.16,1 0.3,1 1,1")
  // Slightly sharper variant for exits and small UI.
  CustomEase.create("ink-sharp", "M0,0 C0.62,0.05 0.2,1 1,1")

  gsap.defaults({ ease: "ink", duration: 1 })
  gsap.config({ nullTargetWarn: false })

  // On phones the address bar collapsing changes the viewport height, which
  // would otherwise trigger a full refresh mid-scroll and make every pinned
  // section jump. Height changes on mobile are ignored; width changes (a real
  // rotation) still refresh.
  ScrollTrigger.config({ ignoreMobileResize: true })

  registered = true
}

let refreshQueued = false

/**
 * Re-measures every ScrollTrigger so that pinned sections are accounted for.
 *
 * A plain `ScrollTrigger.refresh()` measures this page as though no pin
 * spacing existed: with two pinned sections, every trigger below them came out
 * short by exactly the sum of the two pin distances (4486px), so the projects
 * gallery finished scrubbing thousands of pixels before it reached the screen
 * and the sections after it fired early. `refreshPriority` did not fix it.
 *
 * What does fix it is re-measuring in stages, letting layout settle in
 * between: each pin refreshed on its own frame, top to bottom, so the next one
 * measures with the previous one's spacer already in the flow — then
 * everything else, once all the spacers are in place. A pin's spacer is not
 * reflected in layout until a frame has passed, so this cannot be collapsed
 * into one synchronous pass.
 */
export function refreshScrollTriggers() {
  if (typeof window === "undefined" || refreshQueued) return

  // The intro curtain locks the page with `overflow:hidden; height:100%`, so
  // while it is up the document measures one viewport tall and every trigger
  // would be recorded at the wrong place. Fonts settle inside that window, so
  // the refresh they schedule lands right in the middle of it. Wait it out.
  if (document.documentElement.classList.contains("intro-lock")) {
    window.setTimeout(refreshScrollTriggers, 200)
    return
  }

  refreshQueued = true

  ScrollTrigger.refresh()

  const pins = ScrollTrigger.getAll()
    .filter((t) => t.pin)
    .map((t) => {
      const el = t.trigger as HTMLElement | null
      return { t, top: el ? el.getBoundingClientRect().top + window.scrollY : 0 }
    })
    .sort((a, b) => a.top - b.top)
    .map((p) => p.t)

  let i = 0
  const step = () => {
    if (i < pins.length) {
      pins[i++].refresh()
      // Two frames: one for the spacer to land, one for layout to reflect it.
      requestAnimationFrame(() => requestAnimationFrame(step))
      return
    }
    ScrollTrigger.getAll()
      .filter((t) => !t.pin)
      .forEach((t) => t.refresh())
    refreshQueued = false
  }

  requestAnimationFrame(() => requestAnimationFrame(step))
}

export type MotionPref = "system" | "on" | "off"

export const MOTION_KEY = "motion-pref"

/** The visitor's explicit choice, if they made one. */
export function motionPreference(): MotionPref {
  if (typeof window === "undefined") return "system"
  try {
    const stored = localStorage.getItem(MOTION_KEY)
    if (stored === "on" || stored === "off") return stored
  } catch {}
  return "system"
}

/** True when the OS asks for reduced motion, regardless of the site setting. */
export function systemPrefersReducedMotion() {
  if (typeof window === "undefined") return false
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

/**
 * Whether to suppress motion.
 *
 * Motion is on by default, including for systems that ask for reduced motion —
 * a deliberate call by the site's owner, since the animation *is* the design
 * here and defaulting it off left the page looking unfinished. The setting is
 * not ignored outright: visitors whose system asks for reduced motion are
 * offered a one-click switch (see MotionPrompt), and that choice then wins.
 */
export function prefersReducedMotion() {
  if (typeof window === "undefined") return false
  return motionPreference() === "off"
}

export { gsap, ScrollTrigger, SplitText, DrawSVGPlugin, CustomEase, ScrambleTextPlugin }
