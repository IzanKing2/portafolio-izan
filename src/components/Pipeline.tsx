import { Fragment, useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import styles from '../styles/Method.module.css'

const steps = ['spec', 'implement', 'verify', 'ship']
const links = steps.length - 1

interface PartProps {
  progress: MotionValue<number>
  index: number
}

function PipeNode({ progress, index, label }: PartProps & { label: string }) {
  const at = index / links
  const lit = useTransform(progress, [at - 0.08, at], [index === 0 ? 1 : 0.2, 1])
  return (
    <span className={styles.pipeNode}>
      <motion.span className={styles.pipeDot} style={{ opacity: lit }} />
      {label}
    </span>
  )
}

function PipeLine({ progress, index }: PartProps) {
  const scaleX = useTransform(progress, [index / links, (index + 1) / links], [0, 1])
  return (
    <span className={styles.pipeLine}>
      <motion.span className={styles.pipeFill} style={{ scaleX }} />
    </span>
  )
}

/** spec → implement → verify → ship, lit step by step with the scroll. */
function Pipeline() {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'start 0.35'] })
  const progress = useTransform(scrollYProgress, (p) => (reduceMotion ? 1 : p))

  return (
    <div ref={ref} className={styles.pipe} aria-hidden="true">
      {steps.map((step, i) => (
        <Fragment key={step}>
          <PipeNode progress={progress} index={i} label={step} />
          {i < links && <PipeLine progress={progress} index={i} />}
        </Fragment>
      ))}
    </div>
  )
}

export default Pipeline
