import type { Metadata } from "next"
import Link from "next/link"
import { profile } from "@/lib/profile"
import { PrintButton } from "@/components/print-button"

export const metadata: Metadata = {
  title: "Résumé",
  description: `Résumé of ${profile.name} · ${profile.title}.`,
}

function Rule({ label, count }: { label: string; count?: string }) {
  return (
    <div className="mb-6 flex items-baseline justify-between border-b border-rule pb-3">
      <h2 className="meta">{label}</h2>
      {count ? <span className="meta text-muted-foreground">{count}</span> : null}
    </div>
  )
}

export default function ResumePage() {
  return (
    <main className="mx-auto max-w-4xl px-5 pb-24 pt-28 md:px-8">
      {/* Masthead */}
      <header className="border-b border-rule pb-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="index-mark mb-6">
              <b>CV</b>
              <span aria-hidden="true">/</span>
              <span>Curriculum Vitae</span>
            </p>
            <h1 className="display text-[clamp(2.5rem,8vw,5.5rem)]">
              Shaik Abdul <span className="display-italic text-signal">Hafeez</span>
            </h1>
            <p className="mt-4 text-muted-foreground">{profile.title}</p>
          </div>

          <div className="no-print flex gap-2">
            <PrintButton />
            <Link
              href="/"
              className="meta inline-flex items-center border border-rule px-4 py-3 transition-colors hover:border-foreground"
            >
              ← Portfolio
            </Link>
          </div>
        </div>

        <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 md:grid-cols-4">
          {[
            { k: "Email", v: profile.contact.email, href: `mailto:${profile.contact.email}` },
            {
              k: "Phone",
              v: profile.contact.phone,
              href: `tel:${profile.contact.phone.replaceAll(" ", "")}`,
            },
            { k: "Located", v: profile.location },
            { k: "Studio", v: "strophic.in", href: profile.contact.strophic },
          ].map((item) => (
            <div key={item.k}>
              <dt className="meta text-muted-foreground">{item.k}</dt>
              <dd className="mt-1.5 truncate font-mono text-sm">
                {item.href ? (
                  <a href={item.href} className="link-wipe">
                    {item.v}
                  </a>
                ) : (
                  item.v
                )}
              </dd>
            </div>
          ))}
        </dl>
      </header>

      <section className="mt-14">
        <Rule label="Summary" />
        <p className="max-w-3xl text-pretty leading-relaxed text-muted-foreground">{profile.summary}</p>
      </section>

      <section className="mt-14">
        <Rule label="Experience" count={`${profile.experience.length} roles`} />
        <div className="space-y-10">
          {profile.experience.map((exp) => (
            <article key={`${exp.company}-${exp.start}`} className="grid gap-3 md:grid-cols-4 md:gap-8">
              <div className="md:col-span-1">
                <p className="meta text-signal">
                  {exp.start} – {exp.end}
                </p>
                <p className="meta mt-2 text-muted-foreground">{exp.location}</p>
              </div>
              <div className="md:col-span-3">
                <h3 className="text-xl tracking-tight">{exp.company}</h3>
                <p className="display-italic text-lg text-muted-foreground">{exp.role}</p>
                <ul className="mt-4 space-y-2">
                  {exp.bullets.map((b, i) => (
                    <li key={i} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                      <span className="mt-[0.55rem] h-px w-3 shrink-0 bg-signal" aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <Rule label="Projects" count={`${profile.projects.length} selected`} />
        <div className="space-y-8">
          {profile.projects.map((p) => (
            <article key={p.name} className="grid gap-3 md:grid-cols-4 md:gap-8">
              <div className="md:col-span-1">
                <p className="meta text-muted-foreground">{p.type}</p>
              </div>
              <div className="md:col-span-3">
                <h3 className="text-lg tracking-tight">
                  {p.link ? (
                    <a href={p.link} target="_blank" rel="noreferrer" className="link-wipe">
                      {p.name}
                    </a>
                  ) : (
                    p.name
                  )}
                </h3>
                <ul className="mt-3 space-y-2">
                  {p.bullets.map((b, i) => (
                    <li key={i} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                      <span className="mt-[0.55rem] h-px w-3 shrink-0 bg-signal" aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
                <p className="meta mt-3 text-muted-foreground">{p.tech.join(" · ")}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <Rule label="Education" />
        {profile.education.map((e) => (
          <div key={e.school} className="grid grid-cols-12 items-baseline gap-4 border-b border-rule py-5">
            <p className="meta col-span-12 text-muted-foreground md:col-span-3">
              {e.start ? `${e.start} – ${e.end}` : e.end}
            </p>
            <div className="col-span-8 md:col-span-6">
              <h3 className="tracking-tight">{e.school}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{e.credential}</p>
            </div>
            {e.gpa ? (
              <p className="col-span-4 text-right font-mono text-sm md:col-span-3">GPA {e.gpa}</p>
            ) : null}
          </div>
        ))}
      </section>

      <section className="mt-14">
        <Rule label="Publications" />
        {profile.publications.map((p) => (
          <div key={p.title} className="border-b border-rule py-5">
            <h3 className="text-pretty leading-snug tracking-tight">{p.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              {p.venue} · {p.year}
            </p>
            {p.doi ? (
              <a
                href={`https://doi.org/${p.doi}`}
                target="_blank"
                rel="noreferrer"
                className="meta link-wipe mt-2 inline-block text-signal"
              >
                DOI {p.doi}
              </a>
            ) : null}
          </div>
        ))}
      </section>

      <section className="mt-14">
        <Rule label="Skills" />
        <div className="grid gap-6 md:grid-cols-2">
          {[
            { k: "AI, ML & GenAI", v: profile.skills.technical },
            { k: "Frameworks", v: profile.skills.frameworks },
            { k: "Languages", v: profile.skills.languages },
            { k: "Cloud, Data & Tools", v: profile.skills.tools },
            { k: "Design & Craft", v: profile.skills.editing },
            { k: "Working Style", v: profile.skills.soft },
          ].map((group) => (
            <div key={group.k} className="border-t border-rule pt-4">
              <p className="meta text-signal">{group.k}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{group.v.join(" · ")}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
