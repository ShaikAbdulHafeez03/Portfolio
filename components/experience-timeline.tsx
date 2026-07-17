import { Briefcase, ChevronDown } from "lucide-react"
import { profile } from "@/lib/profile"
import { Reveal } from "@/components/reveal"

export function ExperienceTimeline() {
  return (
    <section id="experience" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal className="flex flex-col items-center text-center">
          <span className="section-label">
            <Briefcase className="h-3.5 w-3.5" />
            Career
          </span>
          <h2 className="mt-5 text-balance text-3xl font-bold tracking-tight md:text-4xl">
            Experience <span className="gradient-text">timeline</span>
          </h2>
        </Reveal>

        <div className="relative mt-12">
          {/* Timeline spine */}
          <div
            className="absolute left-4 top-2 bottom-2 w-px bg-linear-to-b from-primary via-accent to-transparent md:left-1/2"
            aria-hidden="true"
          />

          <div className="space-y-10">
            {profile.experience.map((exp, i) => (
              <Reveal key={`${exp.company}-${exp.start}`} delay={i * 100}>
                <div
                  className={`relative flex flex-col gap-4 pl-12 md:w-1/2 md:pl-0 ${
                    i % 2 === 0 ? "md:ml-auto md:pl-12" : "md:mr-auto md:pr-12 md:text-right md:items-end"
                  }`}
                >
                  {/* Node */}
                  <span
                    className={`glow-dot absolute left-4 top-2 h-3 w-3 -translate-x-1/2 rounded-full bg-primary ring-4 ring-background ${
                      i % 2 === 0 ? "md:left-0" : "md:left-auto md:right-0 md:translate-x-1/2"
                    }`}
                    aria-hidden="true"
                  />

                  <div className="card-glow w-full rounded-xl border border-border bg-card/70 p-6 text-left backdrop-blur">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="chip border border-primary/30 bg-primary/10 font-mono text-primary">
                        {exp.start} — {exp.end}
                      </span>
                      <span className="text-xs text-muted-foreground">{exp.location}</span>
                    </div>
                    <h3 className="mt-3 text-lg font-semibold">
                      {exp.role} <span className="text-primary">· {exp.company}</span>
                    </h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">{exp.highlight}</p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {exp.tech.map((t) => (
                        <span key={t} className="skill-chip">
                          {t}
                        </span>
                      ))}
                    </div>

                    <details className="group mt-4">
                      <summary className="flex cursor-pointer list-none items-center gap-1.5 text-sm font-medium text-primary hover:underline">
                        Full details
                        <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                      </summary>
                      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
                        {exp.bullets.map((b, j) => (
                          <li key={j}>{b}</li>
                        ))}
                      </ul>
                    </details>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
