import { ArrowUpRight, Github, Linkedin, Mail, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { profile } from "@/lib/profile"
import { Reveal } from "@/components/reveal"

export function ContactCard() {
  return (
    <section id="contact" className="relative overflow-hidden py-16 md:py-24">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="orb h-80 w-80 bg-primary/30" style={{ bottom: "-6rem", left: "20%" }} />
        <div className="orb h-64 w-64 bg-accent/25" style={{ bottom: "-4rem", right: "15%", animationDelay: "-7s" }} />
      </div>

      <div className="relative mx-auto max-w-6xl px-4">
        <Reveal>
          <div className="gradient-border card-glow border border-transparent p-8 text-center md:p-14">
            <span className="section-label">
              <Mail className="h-3.5 w-3.5" />
              Contact
            </span>
            <h2 className="mt-5 text-balance text-3xl font-bold tracking-tight md:text-5xl">
              Let&apos;s build something <span className="gradient-text">that ships</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground md:text-lg">
              Whether it&apos;s an AI integration, an agentic system, or a product idea, I&apos;m always up for a
              conversation. Reach out directly, or work with my studio at Strophic.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <a href={`mailto:${profile.contact.email}`}>
                  <Mail className="mr-2 h-4 w-4" />
                  {profile.contact.email}
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={`tel:${profile.contact.phone.replaceAll(" ", "")}`}>
                  <Phone className="mr-2 h-4 w-4" />
                  Call me
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={profile.contact.strophic} target="_blank" rel="noreferrer">
                  Hire Strophic
                  <ArrowUpRight className="ml-1.5 h-4 w-4" />
                </a>
              </Button>
            </div>

            <div className="mt-6 flex items-center justify-center gap-2">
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
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
