"use client"

import { useEffect, useState } from "react"
import { profile } from "@/lib/profile"
import { SectionHead } from "@/components/section-head"
import { gsap, prefersReducedMotion, refreshScrollTriggers } from "@/lib/gsap"
import { useGsap } from "@/hooks/use-gsap"
import { cn } from "@/lib/utils"

export function ExperienceTimeline() {
  const [open, setOpen] = useState<number | null>(0)

  const scope = useGsap<HTMLDivElement>(() => {
    const el = scope.current
    if (!el) return

    if (prefersReducedMotion()) {
      gsap.set(".exp-row", { opacity: 1, y: 0 })
      gsap.set(".exp-spine", { scaleY: 1 })
      return
    }

    // The spine inks downward in step with the scroll through the section.
    gsap.fromTo(
      ".exp-spine",
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 65%", end: "bottom 75%", scrub: 0.5 },
      },
    )

    gsap.utils.toArray<HTMLElement>(".exp-row").forEach((row) => {
      gsap.fromTo(
        row,
        { opacity: 0, y: 34 },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          ease: "ink",
          scrollTrigger: { trigger: row, start: "top 85%", once: true },
        },
      )
      // The node on the spine snaps to the signal colour as the row lands.
      gsap.fromTo(
        row.querySelector(".exp-node"),
        { scale: 0 },
        {
          scale: 1,
          duration: 0.6,
          ease: "back.out(2.4)",
          scrollTrigger: { trigger: row, start: "top 82%", once: true },
        },
      )
    })
  }, [])

  // Expanding a record changes page height; triggers below it must re-measure.
  useEffect(() => {
    const id = setTimeout(() => refreshScrollTriggers(), 720)
    return () => clearTimeout(id)
  }, [open])

  return (
    <section id="experience" className="mx-auto max-w-[1400px] px-5 py-20 md:px-8 md:py-28">
      <SectionHead
        index="02"
        label="Career"
        title={
          <>
            Four years of shipping <em className="display-italic text-signal">into production</em>.
          </>
        }
        description="From responsive marketing sites to enterprise OCR pipelines processing twenty thousand invoices a day. Expand any entry for the full record."
      />

      <div ref={scope} className="relative mt-14 pl-8 md:mt-16 md:pl-0">
        {/* Spine */}
        <div
          className="absolute left-0 top-2 h-full w-px bg-rule md:left-[26%]"
          aria-hidden="true"
        >
          <div className="exp-spine h-full w-px origin-top scale-y-0 bg-signal" />
        </div>

        <ol>
          {profile.experience.map((exp, i) => {
            const isOpen = open === i
            return (
              <li key={`${exp.company}-${exp.start}`} className="exp-row relative">
                <div className="grid gap-4 border-b border-rule py-10 md:grid-cols-4 md:gap-8">
                  {/* Node */}
                  <span
                    className="exp-node absolute -left-8 top-[3.1rem] h-2 w-2 -translate-x-[3.5px] rounded-full bg-signal md:left-[26%] md:-translate-x-[3.5px]"
                    aria-hidden="true"
                  />

                  <div className="md:col-span-1 md:pr-10">
                    <p className="meta text-signal">
                      {exp.start} – {exp.end}
                    </p>
                    <p className="meta mt-2 text-muted-foreground">{exp.location}</p>
                  </div>

                  <div className="md:col-span-3 md:pl-10">
                    <h3 className="text-pretty text-2xl tracking-tight md:text-3xl">{exp.company}</h3>
                    <p className="display-italic mt-1 text-xl text-muted-foreground md:text-2xl">
                      {exp.role}
                    </p>
                    <p className="mt-4 max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground">
                      {exp.highlight}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {exp.tech.map((t) => (
                        <span key={t} className="tag">
                          {t}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`exp-detail-${i}`}
                      className="meta mt-6 flex items-center gap-2 text-signal"
                    >
                      {isOpen ? "Collapse" : `Full record · ${exp.bullets.length} entries`}
                      <span
                        className={cn("transition-transform duration-500", isOpen && "rotate-45")}
                        aria-hidden="true"
                      >
                        +
                      </span>
                    </button>

                    <div
                      id={`exp-detail-${i}`}
                      className={cn(
                        "grid transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <div className="overflow-hidden">
                        <ol className="mt-6 space-y-4 border-l border-rule pl-10">
                          {exp.bullets.map((b, j) => (
                            <li key={j} className="relative text-sm leading-relaxed text-muted-foreground">
                              <span className="meta absolute -left-9 top-1 text-signal/70">
                                {String(j + 1).padStart(2, "0")}
                              </span>
                              {b}
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
