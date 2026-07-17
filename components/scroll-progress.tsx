"use client"

import { useEffect, useState } from "react"

export function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight
      setProgress(total > 0 ? window.scrollY / total : 0)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <div
      className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-linear-to-r from-primary via-accent to-primary"
      style={{ transform: `scaleX(${progress})` }}
      aria-hidden="true"
    />
  )
}
