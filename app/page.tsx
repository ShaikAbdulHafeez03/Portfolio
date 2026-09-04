import { Hero } from "@/components/hero"
import { StrophicSection } from "@/components/strophic-section"
import { WorkFrames } from "@/components/work-frames"
import { ExperienceTimeline } from "@/components/experience-timeline"
import { ProjectsGrid } from "@/components/projects-grid"
import { Skills } from "@/components/skills"
import { TechMarquee } from "@/components/tech-marquee"
import { Archive } from "@/components/archive"
import { ContactCard } from "@/components/contact-card"

export default function Page() {
  return (
    <main id="content">
      <Hero />
      <StrophicSection />
      <ExperienceTimeline />
      <ProjectsGrid />
      <WorkFrames />
      <TechMarquee />
      <Skills />
      <Archive />
      <ContactCard />
    </main>
  )
}
