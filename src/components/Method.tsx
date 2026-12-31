import { motion } from 'framer-motion'
import styles from '../styles/Method.module.css'
import { getMethodSteps } from '../data/method'
import { useTranslation } from '../i18n/I18nProvider'
import { reveal } from '../motion'
import Pipeline from './Pipeline'

function Method() {
  const { t, locale } = useTranslation()
  const methodSteps = getMethodSteps(locale)

  return (
    <section id="method" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>{t('method.eyebrow')}</span>
          <h2 className={styles.title}>{t('method.title')}</h2>
          <p className={styles.intro}>{t('method.intro')}</p>

          <Pipeline />
        </div>

        <div className={styles.grid}>
          {methodSteps.map((step, i) => (
            <motion.article
              key={step.id}
              className={styles.card}
              {...reveal}
              transition={{ ...reveal.transition, delay: i * 0.06 }}
            >
              <span className={styles.ghostIndex} aria-hidden="true">
                {step.index}
              </span>
              <span className={styles.index}>{step.index}</span>
              <h3 className={styles.cardTitle}>{step.titulo}</h3>
              <p className={styles.cardText}>{step.descripcion}</p>
              <div className={styles.tags}>
                {step.tags.map((tag) => (
                  <span key={tag} className={styles.tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Method
