import { ArrowUpRight, BookOpen } from "lucide-react"
import { profile } from "@/lib/profile"
import { Reveal } from "@/components/reveal"

export function Publications() {
  return (
    <section id="publications" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal className="flex flex-col items-center text-center">
          <span className="section-label">
            <BookOpen className="h-3.5 w-3.5" />
            Research
          </span>
          <h2 className="mt-5 text-balance text-3xl font-bold tracking-tight md:text-4xl">
            <span className="gradient-text">Publications</span>
          </h2>
        </Reveal>

        <div className="mx-auto mt-12 max-w-3xl space-y-5">
          {profile.publications.map((pub, i) => (
            <Reveal key={pub.title} delay={i * 100}>
              <a
                href={pub.doi ? `https://doi.org/${pub.doi}` : undefined}
                target="_blank"
                rel="noreferrer"
                className="gradient-border card-glow group block border border-transparent p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-semibold leading-snug">{pub.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {pub.venue} · {pub.year}
                    </p>
                    {pub.doi ? (
                      <p className="mt-2 font-mono text-xs text-accent">DOI: {pub.doi}</p>
                    ) : null}
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
