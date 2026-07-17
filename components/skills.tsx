import { Brain, Layers, Terminal, Wrench } from "lucide-react"
import { profile } from "@/lib/profile"
import { Reveal } from "@/components/reveal"

const groups = [
  { key: "technical", title: "AI, ML & GenAI", icon: Brain, items: profile.skills.technical },
  { key: "frameworks", title: "Frameworks & Libraries", icon: Layers, items: profile.skills.frameworks },
  { key: "languages", title: "Languages", icon: Terminal, items: profile.skills.languages },
  { key: "tools", title: "Cloud, Data & Tools", icon: Wrench, items: profile.skills.tools },
]

export function Skills() {
  return (
    <section id="skills" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal className="flex flex-col items-center text-center">
          <span className="section-label">
            <Brain className="h-3.5 w-3.5" />
            Toolbox
          </span>
          <h2 className="mt-5 text-balance text-3xl font-bold tracking-tight md:text-4xl">
            Skills &amp; <span className="gradient-text">technologies</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {groups.map((group, i) => (
            <Reveal key={group.key} delay={i * 80}>
              <div className="card-glow h-full rounded-xl border border-border bg-card/70 p-6 backdrop-blur">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <group.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold">{group.title}</h3>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="skill-chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
