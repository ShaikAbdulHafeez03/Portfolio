"use client"

import { useEffect } from "react"
import posthog from "posthog-js"

const KEY = "phc_zKeVKiZxcVY7EqdFSRWzEk87iLLyN3YdoKDqVWz6iM8N"

// Next.js 15.2 has no instrumentation-client hook yet, so init runs from a
// client component in the root layout. Localhost is skipped so dev traffic
// does not pollute analytics.
export function PostHogProvider() {
  useEffect(() => {
    const local = ["localhost", "127.0.0.1"].includes(window.location.hostname)
    if (local) return

    posthog.init(KEY, {
      api_host: "https://us.i.posthog.com",
      person_profiles: "identified_only",
      capture_pageview: "history_change",
      capture_pageleave: true,
      respect_dnt: true,
    })
    posthog.register({ product: "portfolio" })
  }, [])

  return null
}
