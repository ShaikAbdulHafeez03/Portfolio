"use client"

import { useState } from "react"
import { builds } from "@/lib/builds"
import { SectionHead } from "@/components/section-head"
import { gsap, prefersReducedMotion } from "@/lib/gsap"
import { useGsap } from "@/hooks/use-gsap"

const projects = builds

/** How far behind the front card each one waits, in scale and offset. */
const DEPTH_SCALE = 0.05
const DEPTH_Y = 18
/** Cards deeper than this in the pile are not drawn. */
const VISIBLE_DEPTH = 3

export function ProjectsGrid() {
  const [current, setCurrent] = useState(0)

  const scope = useGsap<HTMLDivElement>(() => {
    const root = scope.current
    if (!root || prefersReducedMotion()) return

    // One card per screen of scroll: the front card leaves, the pile promotes.
    {
      const pin = root.querySelector<HTMLElement>(".proj-pin")
      const cards = gsap.utils.toArray<HTMLElement>(".proj-card", root)
      const slots = gsap.utils.toArray<HTMLElement>(".proj-slot", root)
      if (!pin || cards.length < 2) return

      // Resting pile.
      slots.forEach((slot, i) => gsap.set(slot, { zIndex: cards.length - i }))
      cards.forEach((card, i) =>
        gsap.set(card, {
          scale: 1 - i * DEPTH_SCALE,
          y: i * DEPTH_Y,
          opacity: i < VISIBLE_DEPTH ? 1 : 0,
          transformOrigin: "50% 50%",
          willChange: "transform",
          force3D: true,
        }),
      )

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pin,
          pin: true,
          scrub: 0.6,
          start: "top top",
          end: () => `+=${window.innerHeight * 0.85 * (cards.length - 1)}`,
          invalidateOnRefresh: true,
          // Measured before the client-work pin below it (see there).
          refreshPriority: 2,
          onUpdate: (self) =>
            setCurrent(
              Math.min(projects.length - 1, Math.round(self.progress * (projects.length - 1))),
            ),
        },
      })

      for (let i = 0; i < cards.length - 1; i++) {
        tl.to(
          cards[i],
          { xPercent: 125, rotate: 13, opacity: 0, duration: 1, ease: "power1.in" },
          i,
        )

        for (let k = i + 1; k < cards.length; k++) {
          const depth = k - i - 1
          tl.to(
            cards[k],
            {
              scale: 1 - depth * DEPTH_SCALE,
              y: depth * DEPTH_Y,
              opacity: depth < VISIBLE_DEPTH ? 1 : 0,
              duration: 1,
              ease: "none",
            },
            i,
          )
        }
      }
    }
  }, [])

  return (
    <section id="projects" className="overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-5 pt-14 md:px-8 md:pt-20">
        <SectionHead
          index="03"
          label="Selected Work"
          title={
            <>
              Things I built to <em className="display-italic text-signal">find out</em> if they
              would work.
            </>
          }
          description="Every build in one place: the Strophic products, the agents and pipelines, the one-offs. Some became businesses, some became lessons; all of them shipped."
        />
      </div>

      <div ref={scope} className="mt-10 md:mt-0">
        <div className="proj-pin relative motion:flex motion:h-svh motion:flex-col motion:justify-center motion:overflow-hidden">
          {/* Counter rail */}
          <div className="pointer-events-none absolute inset-x-0 top-16 z-30 mx-auto hidden max-w-[1400px] items-center gap-4 px-5 motion:flex md:top-20 md:px-8">
            <span className="meta text-signal">{String(current + 1).padStart(2, "0")}</span>
            <span className="relative h-px flex-1 bg-rule">
              <span
                className="absolute inset-y-0 left-0 bg-signal transition-[width] duration-500 ease-out"
                style={{ width: `${((current + 1) / projects.length) * 100}%` }}
              />
            </span>
            <span className="meta text-muted-foreground">{String(projects.length).padStart(2, "0")}</span>
          </div>

          <div className="flex flex-col gap-px bg-rule px-5 motion:block motion:h-full motion:bg-transparent motion:px-0">
            {projects.map((project, i) => {
              const Wrapper = project.link ? "a" : "div"
              return (
                // The slot does the centring with flex so GSAP owns the card's
                // transform outright — a Tailwind -translate-x-1/2 on the card
                // would be overwritten the moment a tween touched it.
                <div
                  key={project.name}
                  className="proj-slot contents motion:absolute motion:inset-0 motion:flex motion:items-center motion:justify-center motion:px-5 motion:md:px-8"
                >
                  <Wrapper
                    {...(project.link
                      ? { href: project.link, target: "_blank", rel: "noreferrer" }
                      : {})}
                    className="proj-card plate plate-fill group flex w-full flex-col justify-between border-x-0 p-6 md:p-10 motion:border-x motion:md:w-[min(38rem,80vw)]"
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-4 border-b border-rule pb-5">
                        <span className="meta signal-invert text-signal">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="meta ink-invert text-muted-foreground">{project.type}</span>
                      </div>

                      <div className="mt-6 flex items-start justify-between gap-3 md:mt-8">
                        <h3 className="display text-3xl md:text-5xl">{project.name}</h3>
                        {project.status ? (
                          <span
                            className={
                              project.status === "Live"
                                ? "meta mt-1 shrink-0 bg-signal px-2 py-1 text-signal-ink"
                                : "meta mt-1 shrink-0 border border-rule px-2 py-1 text-muted-foreground"
                            }
                          >
                            {project.status}
                          </span>
                        ) : null}
                      </div>

                      {project.tagline ? (
                        <p className="display-italic signal-invert mt-2 text-lg text-signal">
                          {project.tagline}
                        </p>
                      ) : null}

                      <ul className="mt-5 space-y-2.5 md:mt-6 md:space-y-3">
                        {project.bullets.map((b, j) => (
                          <li
                            key={j}
                            className="ink-invert flex gap-3 text-pretty text-sm leading-relaxed text-muted-foreground"
                          >
                            <span className="mt-[0.55rem] h-px w-3 shrink-0 bg-signal" aria-hidden="true" />
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 md:mt-10">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((t) => (
                          <span key={t} className="tag">
                            {t}
                          </span>
                        ))}
                      </div>
                      {project.link ? (
                        <span className="meta mt-5 flex items-center gap-2 md:mt-6">
                          Open project
                          <span
                            className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-1"
                            aria-hidden="true"
                          >
                            ↗
                          </span>
                        </span>
                      ) : null}
                    </div>
                  </Wrapper>
                </div>
              )
            })}
          </div>

          <p className="meta pointer-events-none absolute inset-x-0 bottom-6 hidden justify-center px-5 text-center text-muted-foreground motion:flex md:bottom-10">
            Keep scrolling. The cards deal one by one.
          </p>
        </div>
      </div>
    </section>
  )
}
