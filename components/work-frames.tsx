"use client"

import { useState } from "react"
import { profile } from "@/lib/profile"
import { gsap, prefersReducedMotion } from "@/lib/gsap"
import { useGsap } from "@/hooks/use-gsap"
import { SectionHead } from "@/components/section-head"

const work = profile.strophic.work

/** A pinned desk calendar: each project turns down over the one before it. */
export function WorkFrames() {
  const [index, setIndex] = useState(0)

  const scope = useGsap<HTMLDivElement>(() => {
    const root = scope.current
    if (!root || prefersReducedMotion()) return

    {
      const pin = root.querySelector<HTMLElement>(".work-pin")
      const frames = gsap.utils.toArray<HTMLElement>(".work-frame", root)
      if (!pin || frames.length < 2) return

      const inners = frames.map((f) => f.querySelector<HTMLElement>(".work-frame-inner"))

      // Hinged along the top edge, so the rotation reads as a page turning
      // rather than a card spinning about its middle. Every page after the
      // first starts folded up out of frame; these have to be explicit sets,
      // because tweens placed later in a scrubbed timeline do not render their
      // "from" state until their turn comes and the pages would all sit
      // stacked and visible at the start.
      // will-change promotes each page to its own layer up front. Without it
      // the browser rasterises them the moment the pin engages, which is
      // exactly when the first page arrives, and that shows as a stutter.
      gsap.set(frames, {
        transformOrigin: "50% 0%",
        backfaceVisibility: "hidden",
        willChange: "transform",
        force3D: true,
      })
      gsap.set(frames.slice(1), { rotateX: -98, opacity: 0 })
      gsap.set(inners.slice(1), { yPercent: 14 })

      const tl = gsap.timeline({
        defaults: { ease: "none", duration: 1 },
        scrollTrigger: {
          trigger: pin,
          pin: true,
          scrub: 0.7,
          start: "top top",
          end: () => `+=${window.innerHeight * 0.85 * (frames.length - 1)}`,
          invalidateOnRefresh: true,
          // Pinned sections must be measured in document order, highest
          // priority first. The projects deck is above this one, so it gets
          // the higher number.
          refreshPriority: 1,
          onUpdate: (self) =>
            setIndex(Math.min(frames.length - 1, Math.round(self.progress * (frames.length - 1)))),
        },
      })

      // One viewport of scroll per page: 60% turning, the rest a hold.
      const FLIP = 0.6

      frames.forEach((frame, i) => {
        if (i === 0) return
        const at = i - 1
        tl
          // Past vertical we would be looking at the back of the page.
          .to(frame, { opacity: 1, duration: FLIP * 0.25, ease: "none" }, at)
          .to(frame, { rotateX: 0, duration: FLIP, ease: "power2.out" }, at)
          .to(inners[i], { yPercent: 0, duration: FLIP, ease: "power2.out" }, at)
      })

      // Pad to full length so the last page gets its hold.
      tl.to({}, { duration: 0.01 }, frames.length - 1)
    }
  }, [])

  return (
    <section id="work" className="mx-auto max-w-[1400px] px-5 py-14 md:px-8 md:py-20">
      <SectionHead
        index="04"
        label="Client Work"
        title={
          <>
            Things other people <em className="display-italic text-signal">asked me</em> to build.
          </>
        }
        description="Work that came in through Strophic. The same workshop, pointed at somebody else's problem."
      />

      <div ref={scope} className="mt-8 md:mt-10">
        <div className="flex items-baseline justify-between border-b border-rule pb-4">
          <h3 className="meta">Selected engagements</h3>
          <span className="meta text-muted-foreground">
            {String(work.length).padStart(2, "0")} builds
          </span>
        </div>

        <div className="work-pin relative motion:h-svh motion:overflow-hidden motion:[perspective:1400px] motion:md:[perspective:1800px]">
          {/* Frame counter: only meaningful while frames are swapping. Sits
              below the fixed header rather than under it. */}
          <div className="pointer-events-none absolute inset-x-0 top-16 z-30 hidden items-center gap-4 motion:flex md:top-20">
            <span className="meta text-signal">{String(index + 1).padStart(2, "0")}</span>
            <span className="relative h-px flex-1 bg-rule">
              <span
                className="absolute inset-y-0 left-0 bg-signal transition-[width] duration-500 ease-out"
                style={{ width: `${((index + 1) / work.length) * 100}%` }}
              />
            </span>
            <span className="meta text-muted-foreground">{String(work.length).padStart(2, "0")}</span>
          </div>

          {work.map((w, i) => (
            <article
              key={w.name}
              className="work-frame relative border-b border-rule bg-paper py-14 motion:absolute motion:inset-0 motion:flex motion:items-center motion:border-b-0 motion:py-0"
              style={{ zIndex: i + 1 }}
            >
              <div className="work-frame-inner grid w-full grid-cols-12 items-baseline gap-x-6 gap-y-5 md:gap-y-8">
                <div className="col-span-12 md:col-span-3">
                  <p className="display text-[clamp(2.75rem,9vw,10rem)] leading-none text-signal">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <p className="meta mt-4 text-muted-foreground">
                    {w.sector} · {w.year}
                  </p>
                </div>

                <div className="col-span-12 md:col-span-9">
                  <p className="meta text-muted-foreground">{w.client}</p>
                  <h4 className="display mt-2 text-[clamp(2.25rem,7vw,6rem)] md:mt-3">{w.name}</h4>
                  <p className="display-italic mt-3 text-[clamp(1.15rem,2.4vw,2.25rem)] text-signal md:mt-4">
                    {w.tagline}
                  </p>
                  <p className="mt-4 max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground md:mt-6 md:text-base">
                    {w.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5 md:mt-7">
                    {w.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 md:mt-9">
                    <a
                      href={w.link}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-3 bg-foreground px-5 py-3 text-background transition-colors hover:bg-signal hover:text-signal-ink md:px-6 md:py-3.5"
                    >
                      <span className="meta">Visit the build</span>
                      <span
                        className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-1"
                        aria-hidden="true"
                      >
                        ↗
                      </span>
                    </a>
                    <a
                      href={w.caseStudy}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-3 border border-rule px-5 py-3 transition-colors hover:border-foreground md:px-6 md:py-3.5"
                    >
                      <span className="meta">Case study</span>
                      <span
                        className="transition-transform duration-500 group-hover:translate-x-1"
                        aria-hidden="true"
                      >
                        →
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
