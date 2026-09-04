import type { ReactNode } from "react"
import { RevealText } from "@/components/motion/reveal-text"
import { Reveal } from "@/components/motion/reveal"
import { cn } from "@/lib/utils"

/** Every section opens the same way: a numbered index rule, then a heading. */
export function SectionHead({
  index,
  label,
  title,
  description,
  className,
}: {
  index: string
  label: string
  title: ReactNode
  description?: ReactNode
  className?: string
}) {
  return (
    <div className={cn("border-t border-rule pt-5", className)}>
      <Reveal className="index-mark">
        <span className="flex items-baseline gap-3">
          <b>{index}</b>
          <span aria-hidden="true">/</span>
          <span>{label}</span>
        </span>
      </Reveal>

      <div className="mt-5 grid gap-4 md:mt-8 md:grid-cols-12 md:gap-8">
        <RevealText
          as="h2"
          className="display text-[clamp(2.25rem,6vw,5.25rem)] md:col-span-7"
        >
          {title}
        </RevealText>

        {description ? (
          <RevealText
            as="p"
            by="words"
            stagger={0.012}
            className="max-w-xl self-end text-pretty text-[0.95rem] leading-relaxed text-muted-foreground md:col-span-5"
          >
            {description}
          </RevealText>
        ) : null}
      </div>
    </div>
  )
}
