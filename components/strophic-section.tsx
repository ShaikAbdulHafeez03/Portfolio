import {
  ArrowUpRight,
  Bot,
  Building2,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Lightbulb,
  Rocket,
  ShieldCheck,
  Target,
  Workflow,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { profile } from "@/lib/profile"
import { Reveal } from "@/components/reveal"

const serviceIcons: Record<string, React.ElementType> = {
  sparkles: Cpu,
  workflow: Workflow,
  code: Code2,
  bot: Bot,
  cloud: Cloud,
  rocket: Rocket,
}

const valueIcons = [Target, Compass, ShieldCheck, Lightbulb]

export function StrophicSection() {
  const s = profile.strophic
  return (
    <section id="strophic" className="relative overflow-hidden py-16 md:py-24">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="orb h-80 w-80 bg-primary/25"
          style={{ top: "10%", right: "-8rem", animationDelay: "-3s" }}
        />
        <div className="orb h-64 w-64 bg-accent/20" style={{ bottom: "5%", left: "-6rem" }} />
      </div>

      <div className="relative mx-auto max-w-6xl px-4">
        {/* Heading */}
        <Reveal className="flex flex-col items-center text-center">
          <span className="section-label">
            <Building2 className="h-3.5 w-3.5" />
            Founder &amp; Builder
          </span>
          <h2 className="mt-5 text-balance text-3xl font-bold tracking-tight md:text-5xl">
            I&apos;m building <span className="gradient-text">{s.name}</span>
          </h2>
          <p className="mt-3 max-w-2xl text-pretty text-lg text-muted-foreground">{s.tagline}</p>
          <p className="mt-5 max-w-3xl text-pretty leading-relaxed text-muted-foreground">{s.story}</p>
          <div className="shimmer-line mt-8 h-px w-full max-w-md" />
        </Reveal>

        {/* Mission */}
        <Reveal delay={100} className="mx-auto mt-10 max-w-3xl">
          <blockquote className="gradient-border card-glow border border-transparent p-6 text-center md:p-8">
            <p className="text-pretty text-lg font-medium leading-relaxed md:text-xl">
              &ldquo;{s.mission}&rdquo;
            </p>
            <footer className="mt-3 text-sm text-muted-foreground">The Strophic mission</footer>
          </blockquote>
        </Reveal>

        {/* Services */}
        <div className="mt-16">
          <Reveal>
            <h3 className="text-center text-xl font-semibold tracking-tight md:text-2xl">What Strophic does</h3>
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {s.services.map((service, i) => {
              const Icon = serviceIcons[service.icon] ?? Cpu
              return (
                <Reveal key={service.name} delay={i * 80}>
                  <div className="card-glow group h-full rounded-xl border border-border bg-card/70 p-6 backdrop-blur">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h4 className="mt-4 font-semibold">{service.name}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.description}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>

        {/* Client work */}
        <div className="mt-16">
          <Reveal>
            <h3 className="text-center text-xl font-semibold tracking-tight md:text-2xl">Client work</h3>
          </Reveal>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {s.work.map((w, i) => {
              const card = (
                <div className="card-glow group h-full rounded-xl border border-border bg-card/70 p-6 backdrop-blur">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs uppercase tracking-widest text-muted-foreground">{w.client}</p>
                      <h4 className="mt-1 text-lg font-semibold text-primary">{w.name}</h4>
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{w.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {w.tags.map((tag) => (
                      <span key={tag} className="skill-chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )
              return (
                <Reveal key={w.name} delay={i * 120}>
                  {w.link ? (
                    <a href={w.link} target="_blank" rel="noreferrer" className="block h-full">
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

        {/* Products */}
        <div className="mt-16">
          <Reveal>
            <h3 className="text-center text-xl font-semibold tracking-tight md:text-2xl">Products we&apos;ve shipped</h3>
          </Reveal>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {s.products.map((product, i) => (
              <Reveal key={product.name} delay={i * 100}>
                <a
                  href={product.link}
                  target="_blank"
                  rel="noreferrer"
                  className="gradient-border card-glow group flex h-full flex-col border border-transparent p-6"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-semibold">{product.name}</h4>
                    <Badge
                      variant={product.status === "Live" ? "default" : "secondary"}
                      className={product.status === "Live" ? "bg-primary text-primary-foreground" : ""}
                    >
                      {product.status}
                    </Badge>
                  </div>
                  <p className="mt-1 text-sm font-medium text-accent">{product.tagline}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{product.description}</p>
                  <span className="mt-auto flex items-center gap-1 pt-4 text-sm font-medium text-primary">
                    Visit product
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="mt-16">
          <Reveal>
            <h3 className="text-center text-xl font-semibold tracking-tight md:text-2xl">How we work</h3>
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {s.values.map((value, i) => {
              const Icon = valueIcons[i % valueIcons.length]
              return (
                <Reveal key={value.name} delay={i * 80}>
                  <div className="card-glow h-full rounded-xl border border-border bg-card/70 p-5 text-center backdrop-blur">
                    <Icon className="mx-auto h-6 w-6 text-primary" />
                    <h4 className="mt-3 text-sm font-semibold">{value.name}</h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{value.description}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>

        <Reveal className="mt-12 text-center">
          <Button asChild size="lg" className="group bg-primary text-primary-foreground hover:bg-primary/90">
            <a href={s.url} target="_blank" rel="noreferrer">
              Visit strophic.in
              <ArrowUpRight className="ml-2 h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
