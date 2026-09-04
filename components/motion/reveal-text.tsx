"use client"

import { type ElementType, type ReactNode } from "react"
import { gsap, SplitText, prefersReducedMotion } from "@/lib/gsap"
import { onceInView } from "@/lib/in-view"
import { useGsap } from "@/hooks/use-gsap"
import { cn } from "@/lib/utils"

type Props = {
  children: ReactNode
  className?: string
  as?: ElementType
  /** Split granularity. Lines read best for headings, words for body copy. */
  by?: "lines" | "words" | "chars"
  delay?: number
  stagger?: number
  /** Play once on mount instead of waiting to be scrolled to. */
  immediate?: boolean
}

/** Masked type reveal: each line rises from below its own baseline. */
export function RevealText({
  children,
  className,
  as: Tag = "div",
  by = "lines",
  delay = 0,
  stagger = 0.09,
  immediate = false,
}: Props) {
  const scope = useGsap<HTMLDivElement>((ctx) => {
    const el = scope.current
    if (!el) return

    if (prefersReducedMotion()) {
      gsap.set(el, { opacity: 1 })
      return
    }

    let cancelled = false
    let stopWatching = () => {}
    let entrance: gsap.core.Tween | null = null

    const onScreen = (node: HTMLElement) => {
      const box = node.getBoundingClientRect()
      return box.top < window.innerHeight && box.bottom > 0
    }

    // The lines are parked below their own baseline until the entrance plays,
    // so anything that stops it from playing leaves the text permanently
    // invisible. This is the backstop: if the element is on screen and still
    // has not moved, put it in its finished state.
    const failsafe = setTimeout(() => {
      const node = scope.current
      if (cancelled || !node) return
      gsap.set(node, { opacity: 1 })
      if (onScreen(node) && entrance && entrance.progress() === 0) entrance.progress(1)
    }, 1500)

    // Splitting before webfonts land measures the fallback face and produces
    // line breaks that jump when the real font swaps in. The race is the point
    // though: this promise is the only gate on the text ever appearing, so it
    // is not allowed to hold things up indefinitely.
    const fontsSettled = Promise.race([
      document.fonts.ready,
      new Promise((resolve) => setTimeout(resolve, 1200)),
    ])

    fontsSettled.then(() => {
      // Adding to an already-reverted context builds the split and then
      // immediately tears it down, leaving the heading unsplit and unrevealed.
      if (cancelled || !scope.current?.isConnected) return

      ctx.add(() => {
        // No autoSplit: it re-splits on resize and discards the tween driving
        // the old lines, and the fonts have already settled by this point.
        const split = SplitText.create(el, {
          type: by === "chars" ? "chars,words,lines" : by === "words" ? "words,lines" : "lines",
          linesClass: "split-line",
          mask: "lines",
        })

        const targets = by === "chars" ? split.chars : by === "words" ? split.words : split.lines
        gsap.set(el, { opacity: 1 })

        // fromTo, not from. A paused `from()` writes its start values to the
        // DOM immediately and only records the destination when it is first
        // played — by which point the DOM *is* the start state, so it recorded
        // "end = yPercent 118, opacity 0" and ran a 1.15s animation from hidden
        // to hidden. The heading reported progress 1 and stayed invisible, its
        // layout space left as an unexplained gap. Stating both ends outright
        // means there is nothing left to infer from a polluted DOM.
        const tween = gsap.fromTo(
          targets,
          {
            yPercent: 118,
            rotate: by === "lines" ? 2.5 : 0,
            opacity: by === "lines" ? 1 : 0,
          },
          {
            yPercent: 0,
            rotate: 0,
            opacity: 1,
            duration: 1.15,
            delay,
            stagger: by === "chars" ? stagger / 3 : stagger,
            ease: "ink",
            paused: true,
          },
        )
        entrance = tween

        // Already in frame by the time the fonts settled: play now rather than
        // wait on an observer callback for something plainly visible.
        if (immediate || onScreen(el)) tween.play()
        // `passed` means the visitor scrolled by while the fonts were still
        // settling, so skip to the finished state rather than animate offscreen.
        else stopWatching = onceInView(el, (passed) => (passed ? tween.progress(1) : tween.play()))
      })
    })

    return () => {
      cancelled = true
      clearTimeout(failsafe)
      stopWatching()
    }
  }, [])

  return (
    <Tag ref={scope} className={cn("opacity-0", className)}>
      {children}
    </Tag>
  )
}
