import Link from "next/link"
import { profile } from "@/lib/profile"

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-muted-foreground">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="font-medium text-foreground">{profile.name}</p>
            <p className="mt-1 text-xs">
              © {new Date().getFullYear()} · AI Engineer &amp; Founder of{" "}
              <a href={profile.contact.strophic} target="_blank" rel="noreferrer" className="underline-slide text-primary">
                Strophic
              </a>
              . Built with Next.js.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <a href={profile.contact.strophic} target="_blank" rel="noreferrer" className="underline-slide">
              strophic.in
            </a>
            <Link href={profile.contact.linkedin} target="_blank" rel="noreferrer" className="underline-slide">
              LinkedIn
            </Link>
            <Link href={profile.contact.github} target="_blank" rel="noreferrer" className="underline-slide">
              GitHub
            </Link>
            <a href={`mailto:${profile.contact.email}`} className="underline-slide">
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
