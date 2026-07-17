import Link from "next/link"
import { profile } from "@/lib/profile"
import { Button } from "@/components/ui/button"
import ThemeToggle from "@/components/theme-toggle"
import { ScrollProgress } from "@/components/scroll-progress"

const navItems = [
  { href: "/#strophic", label: "Strophic" },
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  { href: "/#skills", label: "Skills" },
  { href: "/#education", label: "Education" },
  { href: "/#publications", label: "Publications" },
  { href: "/#contact", label: "Contact" },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-4">
        <nav className="flex h-14 items-center justify-between" aria-label="Primary">
          <Link
            href="/"
            className="group flex items-center gap-2 rounded-sm font-semibold tracking-tight focus:outline-none focus:ring-2 focus:ring-primary/40"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/15 font-mono text-sm font-bold text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              H
            </span>
            <span>Shaik Hafeez</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-primary/10 hover:text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
              >
                {item.label}
              </Link>
            ))}
            <Button asChild size="sm" className="ml-2 bg-primary text-primary-foreground hover:bg-primary/90">
              <Link href="/resume">Resume</Link>
            </Button>
            <ThemeToggle />
          </div>

          {/* Mobile nav: theme + hamburger */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <details className="relative">
              <summary
                aria-label="Open menu"
                className="inline-flex h-9 w-9 cursor-pointer list-none items-center justify-center rounded-md border border-border bg-card text-foreground transition-all hover:-translate-y-0.5 hover:shadow-lg hover:ring-2 hover:ring-primary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
                <span className="sr-only">Open navigation menu</span>
              </summary>

              <div
                className="absolute right-0 mt-2 w-[calc(100vw-2rem)] max-w-xs rounded-lg border border-border bg-popover text-popover-foreground shadow-xl"
                role="menu"
                aria-label="Mobile"
              >
                <div className="grid gap-1 p-2">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="rounded-md px-3 py-2 text-sm hover:bg-primary/10 hover:text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                      role="menuitem"
                    >
                      {item.label}
                    </Link>
                  ))}
                  <Button asChild className="mt-1">
                    <Link href="/resume" role="menuitem">
                      Resume
                    </Link>
                  </Button>
                </div>
              </div>
            </details>
          </div>
        </nav>
      </div>
      <ScrollProgress />
    </header>
  )
}
