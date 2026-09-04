"use client"

import { profile } from "@/lib/profile"
import { SectionHead } from "@/components/section-head"
import { Reveal } from "@/components/motion/reveal"
import { ScrubText } from "@/components/motion/scrub-text"
import { gsap, prefersReducedMotion } from "@/lib/gsap"
import { useGsap } from "@/hooks/use-gsap"

export function StrophicSection() {
  const s = profile.strophic

  // Service rows sweep in from the left as their rule crosses the fold.
  const scope = useGsap<HTMLDivElement>(() => {
    if (prefersReducedMotion()) {
      gsap.set(".service-row", { opacity: 1, xPercent: 0 })
      return
    }
    gsap.fromTo(
      ".service-row",
      { opacity: 0, x: -28 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        stagger: 0.07,
        ease: "ink",
        scrollTrigger: { trigger: scope.current, start: "top 78%", once: true },
      },
    )
  }, [])

  return (
    <section id="approach" className="mx-auto max-w-[1400px] px-5 py-20 md:px-8 md:py-28">
      <SectionHead
        index="01"
        label="How I Build"
        title={
          <>
            I build the thing I <em className="display-italic text-signal">wished existed</em> when
            I hit the problem.
          </>
        }
        description={s.story}
      />

      {/* Mission, set large and inked in on scroll */}
      <div className="mt-16 grid gap-8 border-t border-rule pt-10 md:mt-20 md:grid-cols-12">
        <p className="meta text-muted-foreground md:col-span-3">Why I bother</p>
        <ScrubText className="display text-[clamp(1.75rem,3.6vw,3.25rem)] leading-[1.08] md:col-span-9">
          {s.mission}
        </ScrubText>
      </div>

      {/* Services as a numbered index */}
      <div ref={scope} className="mt-16 md:mt-20">
        <div className="flex items-baseline justify-between border-b border-rule pb-4">
          <h3 className="meta">What I keep building</h3>
          <span className="meta text-muted-foreground">{s.services.length} rabbit holes</span>
        </div>

        <ul>
          {s.services.map((service, i) => (
            <li key={service.name} className="service-row">
              <div className="plate group grid grid-cols-12 items-baseline gap-4 border-x-0 border-t-0 px-1 py-6 transition-colors hover:bg-paper-2 md:gap-8 md:px-4">
                <span className="meta col-span-2 text-signal md:col-span-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h4 className="col-span-10 text-xl tracking-tight md:col-span-4 md:text-2xl">
                  {service.name}
                </h4>
                <p className="col-span-12 text-pretty text-sm leading-relaxed text-muted-foreground md:col-span-6 md:col-start-6">
                  {service.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Values */}
      <div className="mt-16 md:mt-20">
        <div className="border-b border-rule pb-4">
          <h3 className="meta">Rules I keep</h3>
        </div>
        <Reveal stagger={0.08} className="grid md:grid-cols-4">
          {s.values.map((value, i) => (
            <div key={value.name} className="border-b border-rule px-1 py-8 md:border-b-0 md:border-r md:px-6 md:first:pl-1 md:last:border-r-0">
              <span className="meta text-signal">{String(i + 1).padStart(2, "0")}</span>
              <h4 className="mt-4 text-lg tracking-tight">{value.name}</h4>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{value.description}</p>
            </div>
          ))}
        </Reveal>
      </div>

      <Reveal stagger={0.08} className="mt-14 flex flex-wrap items-center justify-center gap-3">
        <a
          href={profile.contact.github}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-3 bg-foreground px-7 py-4 text-background transition-colors hover:bg-signal hover:text-signal-ink"
        >
          <span className="meta">The code on GitHub</span>
          <span
            className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-1"
            aria-hidden="true"
          >
            ↗
          </span>
        </a>
        <a
          href={s.url}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-3 border border-rule px-7 py-4 transition-colors hover:border-foreground"
        >
          <span className="meta">Visit strophic.in</span>
          <span className="transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true">
            →
          </span>
        </a>
      </Reveal>
    </section>
  )
}
