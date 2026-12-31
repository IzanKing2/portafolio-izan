import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'
import styles from '../styles/BetweenStory.module.css'
import { getBetweenStory } from '../data/betweenStory'
import { useTranslation } from '../i18n/I18nProvider'

/**
 * Scroll-driven walk through Between: the stage sticks while the phone moves
 * from one capture to the next. Pinning is pure CSS and only applies on large
 * screens without reduced motion; everywhere else the same markup is a list.
 */
function BetweenStory() {
  const { t, locale } = useTranslation()
  const steps = getBetweenStory(locale)
  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] })

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    setActive(Math.min(steps.length - 1, Math.max(0, Math.floor(p * steps.length))))
  })

  return (
    <section id="between" className={styles.section}>
      <div ref={trackRef} className={styles.track}>
        <div className={styles.stage}>
          <div className={styles.copy}>
            <span className={styles.eyebrow}>{t('story.eyebrow')}</span>
            <h2 className={styles.title}>{t('story.title')}</h2>

            <div className={styles.stepsWrap}>
              <span className={styles.rail} aria-hidden="true">
                <motion.span className={styles.railFill} style={{ scaleY: scrollYProgress }} />
              </span>
              <ol className={styles.steps}>
                {steps.map((step, i) => (
                  <li key={step.id} className={`${styles.step} ${i === active ? styles.stepActive : ''}`}>
                    <h3 className={styles.stepTitle}>{step.titulo}</h3>
                    <p className={styles.stepText}>{step.texto}</p>
                    <img
                      src={step.image}
                      alt={step.alt}
                      width={1080}
                      height={1920}
                      loading="lazy"
                      decoding="async"
                      className={`${styles.shot} ${i < active ? styles.shotPast : ''} ${i > active ? styles.shotNext : ''}`}
                    />
                  </li>
                ))}
              </ol>
            </div>

            <a href={`/${locale}/projects#betweengame`} className={styles.link}>
              {t('story.link')} <FiArrowRight />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BetweenStory
