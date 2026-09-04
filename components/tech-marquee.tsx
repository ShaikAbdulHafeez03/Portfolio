"use client"

import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap"
import { useGsap } from "@/hooks/use-gsap"

const rowA = ["Agentic Systems", "RAG Pipelines", "vLLM", "LangChain", "Qdrant", "MCP", "Fine-tuning"]
const rowB = ["FastAPI", "NestJS", "Next.js", "Docker", "AWS", "OCR at scale", "Prompt Guardrails"]

function Row({ items, direction }: { items: string[]; direction: 1 | -1 }) {
  const scope = useGsap<HTMLDivElement>(() => {
    const track = scope.current?.querySelector<HTMLElement>(".marquee-track")
    if (!track || prefersReducedMotion()) return

    const half = track.scrollWidth / 2
    const loop = gsap.fromTo(
      track,
      { x: direction === 1 ? 0 : -half },
      { x: direction === 1 ? -half : 0, duration: 28, ease: "none", repeat: -1 },
    )

    // Scroll velocity leans on the loop: scroll fast and it races, scroll back
    // up and it runs in reverse. It ties the strip to the page physically
    // instead of leaving it as decoration ticking away on its own clock.
    const settle = gsap
      .delayedCall(0.35, () => gsap.to(loop, { timeScale: 1, duration: 1, overwrite: true }))
      .pause()

    ScrollTrigger.create({
      trigger: scope.current,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        const v = self.getVelocity() / 320
        const timeScale = gsap.utils.clamp(-8, 8, Math.sign(v) * (1 + Math.abs(v)))
        gsap.to(loop, { timeScale, duration: 0.25, overwrite: true })
        settle.restart(true)
      },
    })
  }, [])

  return (
    <div ref={scope} className="overflow-hidden py-3">
      <div className="marquee-track">
        {[...items, ...items].map((item, i) => (
          <span key={`${item}-${i}`} className="flex shrink-0 items-center" aria-hidden={i >= items.length}>
            <span className="display whitespace-nowrap px-6 text-[clamp(2rem,5vw,4.5rem)]">{item}</span>
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-signal" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  )
}

export function TechMarquee() {
  return (
    <div className="select-none border-y border-rule py-6">
      <Row items={rowA} direction={1} />
      <div className="mx-5 border-t border-rule md:mx-8" />
      <Row items={rowB} direction={-1} />
    </div>
  )
}
