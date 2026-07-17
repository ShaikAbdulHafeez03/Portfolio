const marqueeTech = [
  "LangChain",
  "OpenAI Agent SDK",
  "RAG Pipelines",
  "vLLM",
  "Qdrant",
  "FastAPI",
  "NestJS",
  "React",
  "Next.js",
  "Docker",
  "AWS",
  "MCP",
  "Fine-tuning",
  "OCR",
  "Python",
  "TypeScript",
]

export function TechMarquee() {
  return (
    <div className="marquee-mask relative border-y border-border/60 bg-card/40 py-4">
      <div className="marquee gap-10 px-5" style={{ "--marquee-duration": "45s" } as React.CSSProperties}>
        {[...marqueeTech, ...marqueeTech].map((tech, i) => (
          <span
            key={`${tech}-${i}`}
            className="flex items-center gap-10 whitespace-nowrap text-sm font-medium text-muted-foreground"
          >
            {tech}
            <span className="h-1 w-1 rounded-full bg-primary/60" />
          </span>
        ))}
      </div>
    </div>
  )
}
