"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"
import { prefersReducedMotion } from "@/lib/gsap"

/** Ruled lines running the length of the form. */
const LINES = 16
/** Samples along the knot. More is smoother and costs almost nothing here. */
const SEGMENTS = 700
const TUBE_RADIUS = 0.78

/**
 * Reads a theme colour off the document so WebGL follows the CSS palette.
 *
 * The palette is authored in oklch, which THREE.Color cannot parse — it warns
 * and leaves the colour white, which is invisible on paper. Painting the value
 * onto a 1×1 canvas makes the browser resolve it to plain RGB for us, and
 * works for whatever colour space the palette is written in later.
 */
function readInk(): THREE.Color {
  const value = getComputedStyle(document.documentElement).getPropertyValue("--ink").trim()
  const fallback = new THREE.Color(0x231f1c)
  if (!value) return fallback

  const canvas = document.createElement("canvas")
  canvas.width = canvas.height = 1
  const ctx = canvas.getContext("2d", { willReadFrequently: true })
  if (!ctx) return fallback

  ctx.fillStyle = "#000"
  ctx.fillStyle = value
  // An unparseable value leaves fillStyle untouched, so the black stands in.
  ctx.fillRect(0, 0, 1, 1)
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data
  return new THREE.Color(r / 255, g / 255, b / 255)
}

/**
 * A (2,3) torus knot — the spine the ruled lines are wrapped around.
 *
 * Sampled into a closed CatmullRom rather than subclassing THREE.Curve, whose
 * constructor is protected and so cannot be instantiated from outside three.
 */
function knotCurve() {
  const points: THREE.Vector3[] = []
  const STATIONS = 240
  const p = 2
  const q = 3

  for (let i = 0; i < STATIONS; i++) {
    const a = (i / STATIONS) * Math.PI * 2
    const r = 2 + Math.cos(q * a)
    points.push(
      new THREE.Vector3(r * Math.cos(p * a) * 1.05, r * Math.sin(p * a) * 1.05, Math.sin(q * a) * 1.6),
    )
  }

  return new THREE.CatmullRomCurve3(points, true, "catmullrom", 0.5)
}

/**
 * Ruled lines wrapped along a knot: turns on its own, turns further with
 * scroll, leans toward the pointer. Procedural, so there is nothing to load.
 */
export function InkField() {
  const host = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = host.current
    if (!mount) return

    // Locked-down browsers still fail this; the hero must survive it.
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      })
    } catch {
      return
    }

    const reduced = prefersReducedMotion()

    // Phones render at a lower ratio: this is a backdrop, and a retina
    // canvas of it is a lot of fragments for something at 34% opacity.
    const compact = window.innerWidth < 768
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, compact ? 1.5 : 2))
    renderer.setSize(mount.clientWidth, mount.clientHeight)
    renderer.setClearAlpha(0)
    mount.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(34, mount.clientWidth / mount.clientHeight, 0.1, 100)
    camera.position.set(0, 0, compact ? 20 : 17)

    const group = new THREE.Group()
    // Sits behind the name, small enough to stay a backdrop: at full size it
    // swallowed the intro paragraph and the buttons opposite. On a narrow
    // portrait screen there is no room to sit off to one side, so it centres.
    group.position.x = compact ? 0 : -1.4
    group.scale.setScalar(compact ? 0.5 : 0.62)
    scene.add(group)

    const material = new THREE.LineBasicMaterial({
      color: readInk(),
      transparent: true,
      opacity: compact ? 0.26 : 0.34,
    })

    // Frenet frames give a normal and binormal at every station along the
    // curve, which is what keeps the lines evenly spaced around the tube
    // instead of bunching up where it twists.
    const curve = knotCurve()
    const frames = curve.computeFrenetFrames(SEGMENTS, true)
    const points = curve.getSpacedPoints(SEGMENTS)

    const lineCount = compact ? 11 : LINES
    const geometries: THREE.BufferGeometry[] = []
    for (let l = 0; l < lineCount; l++) {
      const angle = (l / lineCount) * Math.PI * 2
      const positions = new Float32Array((SEGMENTS + 1) * 3)

      for (let s = 0; s <= SEGMENTS; s++) {
        const point = points[s]
        const normal = frames.normals[s]
        const binormal = frames.binormals[s]
        // Twist along the length so the lines wrap rather than run straight.
        const a = angle + (s / SEGMENTS) * Math.PI * 2
        const i = s * 3
        positions[i] = point.x + (normal.x * Math.cos(a) + binormal.x * Math.sin(a)) * TUBE_RADIUS
        positions[i + 1] = point.y + (normal.y * Math.cos(a) + binormal.y * Math.sin(a)) * TUBE_RADIUS
        positions[i + 2] = point.z + (normal.z * Math.cos(a) + binormal.z * Math.sin(a)) * TUBE_RADIUS
      }

      const geometry = new THREE.BufferGeometry()
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3))
      geometries.push(geometry)
      group.add(new THREE.Line(geometry, material))
    }

    const resize = () => {
      if (!mount.clientWidth || !mount.clientHeight) return
      camera.aspect = mount.clientWidth / mount.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(mount.clientWidth, mount.clientHeight)
    }

    // Pointer lean and scroll turn, both eased toward a target each frame.
    const target = { x: 0, y: 0, scroll: 0 }
    const current = { x: 0, y: 0, scroll: 0 }

    const onPointer = (event: PointerEvent) => {
      target.x = (event.clientX / window.innerWidth - 0.5) * 2
      target.y = (event.clientY / window.innerHeight - 0.5) * 2
    }
    const onScroll = () => {
      target.scroll = Math.min(1, window.scrollY / Math.max(1, window.innerHeight))
    }

    let frame = 0
    let visible = true
    let started = performance.now()

    const draw = (t: number) => {
      current.x += (target.x - current.x) * 0.05
      current.y += (target.y - current.y) * 0.05
      current.scroll += (target.scroll - current.scroll) * 0.06

      group.rotation.y = t * 0.16 + current.scroll * Math.PI * 1.1 + current.x * 0.35
      group.rotation.x = -0.22 + current.scroll * 0.7 + current.y * 0.22
      group.rotation.z = current.scroll * 0.4
      camera.position.z = (compact ? 20 : 17) - current.scroll * 2.6
      group.position.y = current.scroll * 1.2

      renderer.render(scene, camera)
    }

    const render = () => {
      draw((performance.now() - started) / 1000)
      frame = requestAnimationFrame(render)
    }

    if (reduced) {
      draw(0)
    } else {
      window.addEventListener("pointermove", onPointer, { passive: true })
      window.addEventListener("scroll", onScroll, { passive: true })
      onScroll()
      frame = requestAnimationFrame(render)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (reduced) return
        if (entry.isIntersecting && !visible) {
          visible = true
          started = performance.now()
          frame = requestAnimationFrame(render)
        } else if (!entry.isIntersecting && visible) {
          visible = false
          cancelAnimationFrame(frame)
        }
      },
      { threshold: 0 },
    )
    observer.observe(mount)

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(mount)

    const themeObserver = new MutationObserver(() => {
      material.color = readInk()
      if (reduced) draw(0)
    })
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      resizeObserver.disconnect()
      themeObserver.disconnect()
      window.removeEventListener("pointermove", onPointer)
      window.removeEventListener("scroll", onScroll)
      geometries.forEach((g) => g.dispose())
      material.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div ref={host} className="absolute inset-0" aria-hidden="true" />
}
