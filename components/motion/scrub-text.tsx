"use client"

import { type ElementType, type ReactNode } from "react"
import { gsap, SplitText, prefersReducedMotion } from "@/lib/gsap"
import { useGsap } from "@/hooks/use-gsap"
import { cn } from "@/lib/utils"

/** Copy that inks in word by word, tied to scroll position not a timer. */
export function ScrubText({
  children,
  className,
  as: Tag = "p",
}: {
  children: ReactNode
  className?: string
  as?: ElementType
}) {
  const scope = useGsap<HTMLParagraphElement>((ctx) => {
    const el = scope.current
    if (!el || prefersReducedMotion()) return

    let cancelled = false

    document.fonts.ready.then(() => {
      // Adding to an already-reverted context would split and instantly
      // un-split the copy, dropping the scrub with it.
      if (cancelled || !scope.current?.isConnected) return
      ctx.add(() => {
        const split = SplitText.create(el, { type: "words" })

        gsap.fromTo(
          split.words,
          { opacity: 0.18 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.4,
            scrollTrigger: {
              trigger: el,
              start: "top 78%",
              end: "bottom 55%",
              scrub: 0.4,
            },
          },
        )
      })
    })

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <Tag ref={scope} className={cn(className)}>
      {children}
    </Tag>
  )
}
