"use client"

import { type ElementType, type ReactNode } from "react"
import { gsap, prefersReducedMotion } from "@/lib/gsap"
import { onceInView } from "@/lib/in-view"
import { useGsap } from "@/hooks/use-gsap"
import { cn } from "@/lib/utils"

type Props = {
  children: ReactNode
  className?: string
  as?: ElementType
  /** Seconds. */
  delay?: number
  y?: number
  /** Stagger direct children instead of moving the wrapper as one block. */
  stagger?: number | false
}

/** The workhorse scroll reveal: a short rise, deliberately understated. */
export function Reveal({
  children,
  className,
  as: Tag = "div",
  delay = 0,
  y = 26,
  stagger = false,
}: Props) {
  // The return type is stated so TypeScript does not infer it from a body that
  // closes over `scope`, which it reads as circular.
  const scope = useGsap<HTMLDivElement>((): void | (() => void) => {
    const el = scope.current
    if (!el) return

    if (prefersReducedMotion()) {
      gsap.set(el, { opacity: 1 })
      return
    }

    const targets = stagger === false ? el : Array.from(el.children)
    if (stagger !== false) gsap.set(el, { opacity: 1 })

    const tween = gsap.fromTo(
      targets,
      { opacity: 0, y },
      {
        opacity: 1,
        y: 0,
        duration: 1.05,
        delay,
        stagger: stagger === false ? 0 : stagger,
        ease: "ink",
        paused: true,
      },
    )

    // `passed` means the visitor scrolled by before this ever got to play, so
    // there is nothing to animate — put it straight into its finished state.
    return onceInView(el, (passed) => (passed ? tween.progress(1) : tween.play()))
  }, [])

  return (
    <Tag ref={scope} className={cn("opacity-0", className)}>
      {children}
    </Tag>
  )
}
