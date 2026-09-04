"use client"

import { Github, Linkedin, Mail } from "lucide-react"
import { profile } from "@/lib/profile"
import { scrollTo } from "@/components/motion/smooth-scroll"

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-rule">
      <div className="mx-auto max-w-[1400px] px-5 py-10 md:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="display text-4xl md:text-5xl">
              Shaik <span className="display-italic text-signal">Hafeez</span>
            </p>
            <p className="meta mt-3 text-muted-foreground">
              © {year} · AI Engineer, Hyderabad · Tinkering at{" "}
              <a href={profile.contact.strophic} target="_blank" rel="noreferrer" className="link-wipe">
                Strophic
              </a>
            </p>
          </div>

          <button
            type="button"
            onClick={() => scrollTo(0)}
            className="meta group flex items-center gap-2 self-start text-muted-foreground transition-colors hover:text-foreground md:self-auto"
          >
            <span className="transition-transform duration-500 group-hover:-translate-y-1" aria-hidden="true">
              ↑
            </span>
            Back to top
          </button>
        </div>

        <div className="mt-10 flex gap-2 border-t border-rule pt-6">
          {[
            { label: "GitHub", href: profile.contact.github, Icon: Github, external: true },
            { label: "LinkedIn", href: profile.contact.linkedin, Icon: Linkedin, external: true },
            { label: "Email", href: `mailto:${profile.contact.email}`, Icon: Mail, external: false },
          ].map(({ label, href, Icon, external }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              title={label}
              {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
              className="inline-flex h-10 w-10 items-center justify-center border border-rule text-muted-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
