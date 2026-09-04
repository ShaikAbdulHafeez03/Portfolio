"use client"

import { profile } from "@/lib/profile"
import { SectionHead } from "@/components/section-head"
import { Reveal } from "@/components/motion/reveal"
import { gsap, prefersReducedMotion } from "@/lib/gsap"
import { useGsap } from "@/hooks/use-gsap"

export function Archive() {
  // GPAs count up when their row arrives.
  const scope = useGsap<HTMLDivElement>(() => {
    if (prefersReducedMotion()) return

    // Education rows swing up out of perspective as they arrive.
    gsap.utils.toArray<HTMLElement>(".ledger-row").forEach((row) => {
      gsap.fromTo(
        row,
        { rotateX: -34, y: 46, opacity: 0, transformOrigin: "50% 100%" },
        {
          rotateX: 0,
          y: 0,
          opacity: 1,
          duration: 1.1,
          ease: "ink",
          scrollTrigger: { trigger: row, start: "top 92%", once: true },
        },
      )
    })

    gsap.utils.toArray<HTMLElement>(".gpa").forEach((el) => {
      const target = Number(el.dataset.value ?? 0)
      const value = { n: 0 }
      gsap.to(value, {
        n: target,
        duration: 1.6,
        ease: "ink",
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
        onUpdate: () => {
          el.textContent = value.n.toFixed(2)
        },
      })
    })
  }, [])

  return (
    <section id="archive" className="mx-auto max-w-[1400px] px-5 py-20 md:px-8 md:py-28">
      <SectionHead
        index="06"
        label="Archive"
        title={
          <>
            Where it was <em className="display-italic text-signal">learned</em>, and what got
            written down.
          </>
        }
      />

      <div ref={scope} className="mt-14 grid gap-12 [perspective:1200px] md:mt-16 md:grid-cols-12 md:gap-8">
        {/* Education ledger */}
        <div className="md:col-span-7">
          <div className="flex items-baseline justify-between border-b border-rule pb-4">
            <h3 className="meta">Education</h3>
            <span className="meta text-muted-foreground">Ledger</span>
          </div>

          {/* No Reveal wrapper: the rows animate themselves above. */}
          <div>
            {profile.education.map((edu) => (
              <div
                key={edu.school}
                className="ledger-row grid grid-cols-12 items-baseline gap-x-4 gap-y-2 border-b border-rule py-7"
              >
                <p className="meta col-span-12 text-muted-foreground md:col-span-3">
                  {edu.start ? `${edu.start} – ${edu.end}` : edu.end}
                </p>
                <div className="col-span-8 md:col-span-6">
                  <h4 className="text-pretty text-lg leading-snug tracking-tight">{edu.school}</h4>
                  <p className="mt-1 text-sm text-muted-foreground">{edu.credential}</p>
                </div>
                {edu.gpa ? (
                  <p className="col-span-4 text-right md:col-span-3">
                    <span
                      className="gpa display text-3xl tabular-nums md:text-4xl"
                      data-value={edu.gpa.split("/")[0]}
                    >
                      {edu.gpa.split("/")[0]}
                    </span>
                    <span className="meta ml-1.5 text-muted-foreground">
                      /{edu.gpa.split("/")[1]}
                    </span>
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </div>

        {/* Publications */}
        <div className="md:col-span-5">
          <div className="flex items-baseline justify-between border-b border-rule pb-4">
            <h3 className="meta">Published research</h3>
            <span className="meta text-muted-foreground">
              {String(profile.publications.length).padStart(2, "0")}
            </span>
          </div>

          <Reveal stagger={0.09}>
            {profile.publications.map((pub) => (
              <a
                key={pub.title}
                href={pub.doi ? `https://doi.org/${pub.doi}` : undefined}
                target="_blank"
                rel="noreferrer"
                className="plate plate-fill group block border-x-0 border-t-0 p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <h4 className="display text-2xl leading-tight">{pub.title}</h4>
                  <span
                    className="shrink-0 text-sm transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </div>
                <p className="ink-invert mt-4 text-sm text-muted-foreground">
                  {pub.venue} · {pub.year}
                </p>
                {pub.doi ? <p className="meta signal-invert mt-2 text-signal">DOI {pub.doi}</p> : null}
              </a>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
