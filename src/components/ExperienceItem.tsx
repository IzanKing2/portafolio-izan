import { useRef, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll } from 'framer-motion'
import styles from '../styles/Experiencia.module.css'
import { reveal } from '../motion'

/** Timeline card whose accent edge is drawn as the reader scrolls past it. */
function ExperienceItem({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.5'] })

  return (
    <motion.div ref={ref} className={styles.item} {...reveal}>
      <motion.span
        className={styles.edge}
        style={{ scaleY: reduceMotion ? 1 : scrollYProgress }}
        aria-hidden="true"
      />
      {children}
    </motion.div>
  )
}

export default ExperienceItem
