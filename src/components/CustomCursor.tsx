import { useEffect, useRef } from 'react'
import styles from '../styles/CustomCursor.module.css'

/** Share of the remaining distance the ring covers per 60 fps frame. */
const FOLLOW = 0.18

/**
 * Dot + trailing ring. Positions are written straight to the DOM so moving the
 * mouse never re-renders React, and the loop stops once the ring catches up.
 */
function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring || !window.matchMedia('(hover: hover)').matches) return

    const target = { x: 0, y: 0 }
    const pos = { x: 0, y: 0 }
    let started = false
    let frame = 0
    let last = 0

    const place = (el: HTMLElement, x: number, y: number) => {
      el.style.translate = `${x}px ${y}px`
    }

    const follow = (now: number) => {
      const dt = Math.min(4, (now - last) / (1000 / 60))
      last = now
      const k = 1 - Math.pow(1 - FOLLOW, dt)
      pos.x += (target.x - pos.x) * k
      pos.y += (target.y - pos.y) * k
      const settled = Math.hypot(target.x - pos.x, target.y - pos.y) < 0.1
      if (settled) Object.assign(pos, target)
      place(ring, pos.x, pos.y)
      frame = settled ? 0 : requestAnimationFrame(follow)
    }

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX
      target.y = e.clientY
      place(dot, target.x, target.y)
      if (!started) {
        started = true
        Object.assign(pos, target)
        dot.classList.add(styles.dotVisible)
        ring.classList.add(styles.ringVisible)
      }
      if (!frame) {
        last = performance.now()
        frame = requestAnimationFrame(follow)
      }
    }

    const onOver = (e: MouseEvent) => {
      const interactive = e.target instanceof Element && e.target.closest('a, button') !== null
      ring.classList.toggle(styles.ringHover, interactive)
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onOver)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className={styles.dot} aria-hidden="true" />
      <div ref={ringRef} className={styles.ring} aria-hidden="true" />
    </>
  )
}

export default CustomCursor
