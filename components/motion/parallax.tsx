"use client"

import { type ElementType, type ReactNode } from "react"
import { gsap, prefersReducedMotion } from "@/lib/gsap"
import { useGsap } from "@/hooks/use-gsap"
import { cn } from "@/lib/utils"

/** Moves children at a different rate from the page. Small values only. */
export function Parallax({
  children,
  className,
  as: Tag = "div",
  /** Fraction of its own height to travel across the full pass. Negative drifts down. */
  speed = 0.12,
}: {
  children: ReactNode
  className?: string
  as?: ElementType
  speed?: number
}) {
  const scope = useGsap<HTMLDivElement>(() => {
    const el = scope.current
    if (!el || prefersReducedMotion()) return

    gsap.fromTo(
      el,
      { yPercent: speed * 100 },
      {
        yPercent: -speed * 100,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 },
      },
    )
  }, [])

  return (
    <Tag ref={scope} className={cn(className)}>
      {children}
    </Tag>
  )
}
