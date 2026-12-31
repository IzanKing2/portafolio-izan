import { useEffect, useRef } from 'react'
import { sampleBrainPoints } from './brainShape'

interface Node {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  opacity: number
  /** Normalised target inside the brain silhouette */
  tx: number
  ty: number
  /** 0..1 — when (within the formation window) this node starts heading to its target */
  delay: number
  phase: number
  /** 0 (loose) → 1 (flowed into the thread that runs down the page) */
  flow: number
  /** 1 → 0 decaying "firing" glow */
  pulse: number
}

const START_DELAY = 1200 // ms of free drifting before the brain starts forming
const FORM_SPAN = 4200 // ms over which nodes are released toward the brain
const LINK_DIST = 60
const MOUSE_RADIUS = 120
/** Scroll window (share of the hero height) in which the brain dissolves. */
const FLOW_FROM = 0.12
const FLOW_TO = 0.8

const smoothstep = (t: number) => {
  const c = Math.min(1, Math.max(0, t))
  return c * c * (3 - 2 * c)
}

interface Props {
  className?: string
}

/**
 * Drifting particle network that gradually organises itself into a brain and,
 * as the hero scrolls away, pours into the vertical thread of the page.
 * Decorative only — hidden from assistive tech, static for reduced-motion users.
 */
function NeuralBrainCanvas({ className }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const count = window.innerWidth < 700 ? 110 : 230
    const shape = sampleBrainPoints(count)

    let width = 0
    let height = 0
    let brain = { cx: 0, cy: 0, size: 0 }
    /** Same x as --thread-x in index.css. */
    let threadX = 0
    let scroll = 0

    const layout = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.offsetWidth
      height = canvas.offsetHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const maxWidth = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--max-width')) || 1200
      threadX = Math.max(9.6, (width - maxWidth) / 2 - 22.4)
      const wide = width > 960
      // Centre the brain on the right part of the page container, not the window.
      const contentWidth = Math.min(width - 64, 1200)
      const contentLeft = (width - contentWidth) / 2
      brain = {
        cx: wide ? contentLeft + contentWidth * 0.8 : width * 0.5,
        // On wide screens the brain sits above the architecture strip; on
        // narrow ones it fills the upper part of the hero behind the copy.
        cy: wide ? height * 0.44 : height * 0.3,
        size: Math.min(contentWidth * (wide ? 0.46 : 0.9), height * (wide ? 0.72 : 0.5), 640),
      }
    }
    layout()

    const readScroll = () => {
      scroll = Math.max(0, -canvas.getBoundingClientRect().top) / (height || 1)
    }
    readScroll()

    const targetX = (n: Node, t: number) =>
      brain.cx + (n.tx + Math.sin(t * 0.0009 + n.phase) * 0.006) * brain.size
    const targetY = (n: Node, t: number) =>
      brain.cy + (n.ty + Math.cos(t * 0.0011 + n.phase) * 0.006) * brain.size

    const nodes: Node[] = shape.map((p) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      radius: Math.random() * 1.3 + 1,
      opacity: Math.random() * 0.35 + 0.4,
      tx: p.x,
      ty: p.y,
      delay: Math.random(),
      phase: Math.random() * Math.PI * 2,
      flow: 0,
      pulse: 0,
    }))

    const mouse: { x: number | null; y: number | null } = { x: null, y: null }
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height)
      // Behind the copy on narrow screens: keep the brain subtle so text stays legible.
      ctx.globalAlpha = width > 960 ? 1 : 0.5

      for (const n of nodes) {
        const a = Math.min(1, n.opacity + n.pulse * 0.6)
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.radius + n.pulse * 1.8, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(245, 196, 0, ${a})`
        ctx.fill()
      }

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          // Links fade as the nodes pour into the thread, where they would all overlap.
          const loose = 1 - Math.max(a.flow, b.flow)
          if (loose < 0.05) continue
          const dx = a.x - b.x
          const dy = a.y - b.y
          const distSq = dx * dx + dy * dy
          if (distSq < LINK_DIST * LINK_DIST) {
            const dist = Math.sqrt(distSq)
            const glow = Math.max(a.pulse, b.pulse) * 0.35
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = `rgba(245, 196, 0, ${(0.24 * (1 - dist / LINK_DIST) + glow) * loose})`
            ctx.lineWidth = 0.6
            ctx.stroke()
          }
        }
      }
    }

    if (reducedMotion) {
      nodes.forEach((n) => {
        n.x = targetX(n, 0)
        n.y = targetY(n, 0)
      })
      render()
      window.addEventListener('resize', onResizeStatic)
      return () => window.removeEventListener('resize', onResizeStatic)
    }

    function onResizeStatic() {
      layout()
      nodes.forEach((n) => {
        n.x = targetX(n, 0)
        n.y = targetY(n, 0)
      })
      render()
    }

    let raf = 0
    const t0 = performance.now()
    let last = t0

    const frame = (now: number) => {
      const t = now - t0
      // Physics is expressed per 60 fps frame and scaled by elapsed time, so the
      // brain settles the same way on 30 Hz, 60 Hz and 144 Hz displays.
      const dt = Math.min(6, (now - last) / (1000 / 60))
      last = now

      const flowing = (scroll - FLOW_FROM) / (FLOW_TO - FLOW_FROM)

      for (const n of nodes) {
        const k = smoothstep((t - START_DELAY - n.delay * FORM_SPAN) / 1800)

        // Staggered by `delay`, so the brain unravels instead of moving as a block.
        n.flow = smoothstep(flowing * 1.6 - n.delay * 0.6)

        if (n.flow > 0) {
          // End of the flow: spread along the thread, down to the edge of the hero.
          const endY = height * (0.62 + 0.38 * n.delay)
          const goalX = targetX(n, t) + (threadX - targetX(n, t)) * n.flow
          const goalY = targetY(n, t) + (endY - targetY(n, t)) * n.flow
          n.vx += (goalX - n.x) * 0.03 * dt
          n.vy += (goalY - n.y) * 0.03 * dt
          const damping = Math.pow(0.78, dt)
          n.vx *= damping
          n.vy *= damping
        } else if (k > 0) {
          // spring toward the target, stronger as k → 1, with damping so it settles
          n.vx += (targetX(n, t) - n.x) * 0.006 * k * dt
          n.vy += (targetY(n, t) - n.y) * 0.006 * k * dt
          const damping = Math.pow(1 - 0.07 * k, dt)
          n.vx *= damping
          n.vy *= damping
        }

        if (mouse.x !== null && mouse.y !== null) {
          const dx = n.x - mouse.x
          const dy = n.y - mouse.y
          const dist = Math.hypot(dx, dy)
          if (dist < MOUSE_RADIUS && dist > 0.1) {
            const push = ((MOUSE_RADIUS - dist) / MOUSE_RADIUS) * 0.9
            n.vx += (dx / dist) * push * dt
            n.vy += (dy / dist) * push * dt
          }
        }

        n.x += n.vx * dt
        n.y += n.vy * dt
        if (n.pulse > 0) n.pulse = Math.max(0, n.pulse - 0.014 * dt)

        // free-drift phase: bounce off the edges
        if (k < 1 && n.flow === 0) {
          if (n.x < 0 || n.x > width) n.vx *= -1
          if (n.y < 0 || n.y > height) n.vy *= -1
        }
      }

      // occasionally "fire" a neuron once the shape has mostly formed
      if (t > START_DELAY + FORM_SPAN && Math.random() < 0.06 * dt) {
        nodes[Math.floor(Math.random() * nodes.length)].pulse = 1
      }

      render()
      raf = requestAnimationFrame(frame)
    }

    // Only animate while the hero is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf)
      if (!entry.isIntersecting) return
      last = performance.now()
      raf = requestAnimationFrame(frame)
    })
    observer.observe(canvas)

    const onResize = () => {
      layout()
      readScroll()
    }
    window.addEventListener('scroll', readScroll, { passive: true })
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('resize', onResize)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', readScroll)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />
}

export default NeuralBrainCanvas
