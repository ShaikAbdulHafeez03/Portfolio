"use client"

import { useEffect, useState } from "react"

/**
 * Tracks a media query in React state.
 *
 * Preferred over `gsap.matchMedia()` for the pinned sections: two pins living
 * in separate matchMedia contexts do not refresh in document order, so the
 * lower one measures its start as though the pin above it added no scroll
 * distance. Driving the breakpoint from React keeps every ScrollTrigger in one
 * context, where refreshPriority actually orders them.
 *
 * Returns false on the server and for the first client render, so anything
 * using it must be safe to build twice.
 */
export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia(query)
    const update = () => setMatches(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [query])

  return matches
}
