/** Reveal once the element's top has come this far into the viewport. */
const ENTER_RATIO = 0.88

/** How long a burst of scrolling is allowed to run before the backstop sweeps. */
const SWEEP_DELAY = 120

type Enter = (passed: boolean) => void

const waiting = new Map<Element, Enter>()
let observer: IntersectionObserver | null = null
let sweepTimer = 0
let listening = false

function fire(el: Element, passed: boolean) {
  const enter = waiting.get(el)
  if (!enter) return
  waiting.delete(el)
  observer?.unobserve(el)
  if (waiting.size === 0) stopSweeping()
  enter(passed)
}

/** True when the element was handled, either because it arrived or was missed. */
function check(el: Element) {
  const rect = el.getBoundingClientRect()
  // Entirely above the fold: the visitor is already past it, so there is no
  // entrance left to play — it just needs to be there when they scroll back.
  if (rect.bottom <= 0) {
    fire(el, true)
    return true
  }
  if (rect.top < window.innerHeight * ENTER_RATIO) {
    fire(el, false)
    return true
  }
  return false
}

function sweep() {
  sweepTimer = 0
  for (const el of Array.from(waiting.keys())) {
    if (!el.isConnected) {
      waiting.delete(el)
      observer?.unobserve(el)
      continue
    }
    check(el)
  }
  if (waiting.size === 0) stopSweeping()
}

function onScroll() {
  if (sweepTimer) return
  sweepTimer = window.setTimeout(sweep, SWEEP_DELAY)
}

function startSweeping() {
  if (listening) return
  listening = true
  window.addEventListener("scroll", onScroll, { passive: true })
  window.addEventListener("resize", onScroll)
}

function stopSweeping() {
  if (!listening) return
  listening = false
  window.removeEventListener("scroll", onScroll)
  window.removeEventListener("resize", onScroll)
  if (sweepTimer) {
    clearTimeout(sweepTimer)
    sweepTimer = 0
  }
}

/**
 * Runs `enter` the first time an element reaches the viewport, then stops
 * watching it. `passed` is true when the element had already been scrolled past
 * by the time we got to it, so the caller can snap to the finished state rather
 * than play an entrance behind the visitor's back.
 *
 * An IntersectionObserver on its own is not enough. It reports only what is on
 * screen at a rendering step, so an element that crosses the entire viewport
 * between two frames is never reported as intersecting at all — routine with
 * smooth scrolling, a flicked wheel, an anchor jump or scroll restoration. Every
 * heading and card on this page is parked at opacity 0 waiting for this
 * callback, so one missed frame used to leave a section permanently blank with
 * its layout space still reserved, reading as a huge unexplained gap.
 *
 * So the observer stays as the fast path — it fires the instant something
 * scrolls into frame, at no measurement cost — and a throttled sweep over the
 * elements still waiting is the backstop. The sweep reads geometry directly, so
 * it cannot miss; it runs at most every SWEEP_DELAY ms, only while something is
 * still waiting, and unhooks itself once the page has fully revealed.
 */
export function onceInView(el: Element, enter: Enter) {
  if (typeof window === "undefined") {
    enter(false)
    return () => {}
  }

  waiting.set(el, enter)

  // Already in frame — or already behind us, on a restored scroll position.
  if (check(el)) return () => {}

  if (typeof IntersectionObserver !== "undefined") {
    observer ??= new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) fire(entry.target, false)
      },
      { rootMargin: `0px 0px -${Math.round((1 - ENTER_RATIO) * 100)}% 0px` },
    )
    observer.observe(el)
  }
  startSweeping()

  return () => {
    if (!waiting.delete(el)) return
    observer?.unobserve(el)
    if (waiting.size === 0) stopSweeping()
  }
}
