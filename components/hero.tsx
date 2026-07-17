import Link from "next/link"
import { ArrowRight, Github, Linkedin, Mail, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { profile } from "@/lib/profile"
import { Typewriter } from "@/components/typewriter"
import { Reveal } from "@/components/reveal"

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="grid-bg absolute inset-0" />
        <div
          className="orb h-72 w-72 bg-primary/40 md:h-96 md:w-96"
          style={{ top: "-4rem", left: "-4rem" }}
        />
        <div
          className="orb h-72 w-72 bg-accent/30 md:h-96 md:w-96"
          style={{ top: "8rem", right: "-6rem", animationDelay: "-5s" }}
        />
        <div
          className="orb h-56 w-56"
          style={{
            bottom: "-2rem",
            left: "35%",
            animationDelay: "-9s",
            background: "oklch(0.75 0.17 330 / 0.25)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-20 md:pb-24 md:pt-28">
        <div className="flex flex-col items-start gap-7">
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <span className="chip border border-primary/30 bg-primary/10 text-primary">
                <span className="glow-dot mr-2 inline-block h-2 w-2 rounded-full bg-primary" />
                Open to interesting problems
              </span>
              <span className="chip border border-border bg-card text-muted-foreground">
                <MapPin className="mr-1.5 h-3 w-3" />
                {profile.location}
              </span>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="text-balance text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
              Hi, I&apos;m <span className="gradient-text">{profile.name.split(" ").pop()}</span>
              <span className="mt-3 block text-2xl font-semibold text-muted-foreground md:text-4xl">
                <Typewriter words={profile.roles} className="text-foreground" />
              </span>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="max-w-3xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
              {profile.summary}
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="group bg-primary text-primary-foreground hover:bg-primary/90">
                <Link href="/#strophic">
                  Explore Strophic
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="backdrop-blur">
                <Link href="/resume">View Resume</Link>
              </Button>
              <div className="ml-1 flex items-center gap-2">
                <Button asChild variant="ghost" size="icon" aria-label="GitHub">
                  <a href={profile.contact.github} target="_blank" rel="noreferrer">
                    <Github className="h-5 w-5" />
                  </a>
                </Button>
                <Button asChild variant="ghost" size="icon" aria-label="LinkedIn">
                  <a href={profile.contact.linkedin} target="_blank" rel="noreferrer">
                    <Linkedin className="h-5 w-5" />
                  </a>
                </Button>
                <Button asChild variant="ghost" size="icon" aria-label="Email">
                  <a href={`mailto:${profile.contact.email}`}>
                    <Mail className="h-5 w-5" />
                  </a>
                </Button>
              </div>
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  )
}
