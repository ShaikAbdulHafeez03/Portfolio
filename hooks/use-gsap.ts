"use client"

import { useLayoutEffect, useEffect, useRef, type DependencyList, type RefObject } from "react"
import { gsap } from "@/lib/gsap"

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect

/**
 * Runs GSAP code inside a `gsap.context()` scoped to `scope`, so every tween,
 * ScrollTrigger and SplitText created inside is reverted automatically on
 * unmount or dependency change. Without this, React Strict Mode's double-mount
 * leaves duplicate ScrollTriggers behind and scroll positions drift.
 */
export function useGsap<T extends HTMLElement>(
  // A returned function is treated as cleanup by gsap.context, so the type has
  // to say so: otherwise TypeScript infers the callback's return from its body
  // and trips over the scope ref the body closes over.
  callback: (ctx: gsap.Context) => void | (() => void),
  deps: DependencyList = [],
): RefObject<T | null> {
  const scope = useRef<T>(null)

  useIsomorphicLayoutEffect(() => {
    if (!scope.current) return
    const ctx = gsap.context(callback, scope)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return scope
}

/** Same as above, but for animations that are not scoped to a DOM subtree. */
export function useGsapEffect(callback: () => void, deps: DependencyList = []) {
  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(callback)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
