import { GraduationCap } from "lucide-react"
import { profile } from "@/lib/profile"
import { Reveal } from "@/components/reveal"

export function Education() {
  return (
    <section id="education" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal className="flex flex-col items-center text-center">
          <span className="section-label">
            <GraduationCap className="h-3.5 w-3.5" />
            Academics
          </span>
          <h2 className="mt-5 text-balance text-3xl font-bold tracking-tight md:text-4xl">
            Education &amp; <span className="gradient-text">grades</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {profile.education.map((edu, i) => (
            <Reveal key={edu.school} delay={i * 100}>
              <div className="card-glow flex h-full flex-col rounded-xl border border-border bg-card/70 p-6 backdrop-blur">
                <p className="font-mono text-xs text-muted-foreground">
                  {edu.start ? `${edu.start} — ${edu.end}` : edu.end}
                </p>
                <h3 className="mt-2 font-semibold leading-snug">{edu.school}</h3>
                <p className="mt-1 flex-1 text-sm text-muted-foreground">{edu.credential}</p>
                {edu.gpa ? (
                  <p className="mt-4 inline-flex items-baseline gap-2">
                    <span className="gradient-text text-2xl font-bold">{edu.gpa.split("/")[0]}</span>
                    <span className="text-xs text-muted-foreground">/ {edu.gpa.split("/")[1]} GPA</span>
                  </p>
                ) : null}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
