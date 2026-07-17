import { Hero } from "@/components/hero"
import { StrophicSection } from "@/components/strophic-section"
import { ExperienceTimeline } from "@/components/experience-timeline"
import { ProjectsGrid } from "@/components/projects-grid"
import { Skills } from "@/components/skills"
import { TechMarquee } from "@/components/tech-marquee"
import { Education } from "@/components/education"
import { Publications } from "@/components/publications"
import { ContactCard } from "@/components/contact-card"

export default function Page() {
  return (
    <main>
      <a href="#content" className="sr-only focus:not-sr-only">
        Skip to content
      </a>
      <Hero />
      <div id="content" />
      <StrophicSection />
      <ExperienceTimeline />
      <ProjectsGrid />
      <Skills />
      <TechMarquee />
      <Education />
      <Publications />
      <ContactCard />
    </main>
  )
}
