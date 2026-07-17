import { ArrowUpRight, FolderGit2 } from "lucide-react"
import { profile } from "@/lib/profile"
import { Reveal } from "@/components/reveal"

export function ProjectsGrid() {
  return (
    <section id="projects" className="relative overflow-hidden py-16 md:py-24">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="orb h-72 w-72 bg-accent/20" style={{ top: "20%", left: "-6rem", animationDelay: "-6s" }} />
      </div>

      <div className="relative mx-auto max-w-6xl px-4">
        <Reveal className="flex flex-col items-center text-center">
          <span className="section-label">
            <FolderGit2 className="h-3.5 w-3.5" />
            Portfolio
          </span>
          <h2 className="mt-5 text-balance text-3xl font-bold tracking-tight md:text-4xl">
            Featured <span className="gradient-text">projects</span>
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Things I&apos;ve built while learning and exploring, from AI agents to full-stack products.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {profile.projects.map((project, i) => {
            const card = (
              <div className="gradient-border card-glow group flex h-full flex-col border border-transparent p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-widest text-accent">{project.type}</p>
                    <h3 className="mt-1.5 text-lg font-semibold leading-snug">{project.name}</h3>
                  </div>
                  {project.link ? (
                    <span className="rounded-full border border-border p-2 text-muted-foreground transition-all group-hover:border-primary/50 group-hover:text-primary">
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  ) : null}
                </div>
                <ul className="mt-4 flex-1 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  {project.bullets.map((b, j) => (
                    <li key={j} className="flex gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2 border-t border-border/60 pt-4">
                  {project.tech.map((t) => (
                    <span key={t} className="skill-chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )

            return (
              <Reveal key={project.name} delay={(i % 3) * 100}>
                {project.link ? (
                  <a href={project.link} target="_blank" rel="noreferrer" className="block h-full">
                    {card}
                  </a>
                ) : (
                  card
                )}
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
