"use client"

import { profile } from "@/lib/profile"
import { SectionHead } from "@/components/section-head"
import { gsap, prefersReducedMotion } from "@/lib/gsap"
import { useGsap } from "@/hooks/use-gsap"

const groups = [
  { title: "AI, ML & GenAI", note: "Core", items: profile.skills.technical },
  { title: "Frameworks & Libraries", note: "Daily", items: profile.skills.frameworks },
  { title: "Languages", note: "Fluent", items: profile.skills.languages },
  { title: "Cloud, Data & Tools", note: "Infra", items: profile.skills.tools },
  { title: "Design & Craft", note: "Adjacent", items: profile.skills.editing },
]

export function Skills() {
  const scope = useGsap<HTMLDivElement>(() => {
    if (prefersReducedMotion()) {
      gsap.set(".stack-item", { opacity: 1, y: 0 })
      return
    }

    gsap.utils.toArray<HTMLElement>(".stack-row").forEach((row, i) => {
      gsap.fromTo(
        row.querySelectorAll(".stack-item"),
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.022,
          ease: "ink",
          scrollTrigger: { trigger: row, start: "top 88%", once: true },
        },
      )

      // Alternate rows drift sideways as the section passes.
      const drift = i % 2 === 0 ? 34 : -34
      gsap.fromTo(
        row.querySelector("ul"),
        { x: drift },
        {
          x: -drift,
          ease: "none",
          scrollTrigger: { trigger: row, start: "top bottom", end: "bottom top", scrub: 0.8 },
        },
      )
    })
  }, [])

  const total = groups.reduce((sum, g) => sum + g.items.length, 0)

  return (
    <section id="stack" className="mx-auto max-w-[1400px] px-5 py-20 md:px-8 md:py-28">
      <SectionHead
        index="05"
        label="Stack"
        title={
          <>
            The tools I reach for, and the ones I{" "}
            <em className="display-italic text-signal">keep reaching for</em>.
          </>
        }
        description={`${total} technologies across models, pipelines, backends and interfaces, grouped by how often they end up in the repo.`}
      />

      <div ref={scope} className="mt-14 md:mt-16">
        {groups.map((group, i) => (
          <div
            key={group.title}
            className="stack-row grid gap-5 border-t border-rule py-9 md:grid-cols-12 md:gap-8"
          >
            <div className="md:col-span-3">
              <div className="flex items-baseline gap-3">
                <span className="meta text-signal">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-lg tracking-tight">{group.title}</h3>
              </div>
              <p className="meta mt-2 pl-9 text-muted-foreground">
                {group.note} · {group.items.length}
              </p>
            </div>

            <ul className="flex flex-wrap gap-x-1.5 gap-y-2 md:col-span-9">
              {group.items.map((item) => (
                <li key={item} className="stack-item">
                  <span className="tag transition-colors hover:border-foreground hover:text-foreground">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="border-t border-rule" />
      </div>
    </section>
  )
}
