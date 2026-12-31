import { useEffect, useRef, useState } from 'react'
import { useInView } from '../hooks/useInView'
import { getStats } from '../data/technologies'
import styles from '../styles/Tecnologias.module.css'
import { useTranslation } from '../i18n/I18nProvider'

const COUNT_MS = 900

/**
 * Headline numbers. The real figures are what gets prerendered; they only count
 * up when the row starts below the fold and motion is welcome.
 */
function StatsRow() {
  const { locale } = useTranslation()
  const stats = getStats(locale)
  const [ref, inView] = useInView<HTMLDivElement>()
  /** Share of the final figure being shown, 0..1. */
  const [progress, setProgress] = useState(1)
  const armed = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (el.getBoundingClientRect().top < window.innerHeight) return
    armed.current = true
    setProgress(0)
  }, [ref])

  useEffect(() => {
    if (!inView || !armed.current) return
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min(1, Math.max(0, now - start) / COUNT_MS)
      setProgress(1 - Math.pow(1 - p, 3))
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView])

  return (
    <div ref={ref} className={styles.stats}>
      {stats.map((stat) => (
        <div key={stat.id} className={styles.stat}>
          <span className={styles.statNumber}>
            {Math.round(stat.numero * progress)}
            {stat.sufijo && <span className={styles.statSuffix}>{stat.sufijo}</span>}
          </span>
          <span className={styles.statLabel}>{stat.label}</span>
        </div>
      ))}
    </div>
  )
}

export default StatsRow
