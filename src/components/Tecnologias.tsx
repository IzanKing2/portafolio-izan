import { motion } from 'framer-motion'
import styles from '../styles/Tecnologias.module.css'
import { getTechGroups } from '../data/technologies'
import { techIcons } from '../data/techIcons'
import { useTranslation } from '../i18n/I18nProvider'
import { reveal } from '../motion'
import StatsRow from './StatsRow'

function Tecnologias() {
  const { t, locale } = useTranslation()
  const groups = getTechGroups(locale)

  return (
    <section id="tech" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>{t('tech.eyebrow')}</span>
          <h2 className={styles.title}>{t('tech.title')}</h2>
        </div>

        <StatsRow />

        <motion.div className={styles.rows} {...reveal}>
          {groups.map((group) => {
            const highlighted = group.id === 'ai-method'
            return (
              <div
                key={group.id}
                className={`${styles.row} ${highlighted ? styles.highlight : ''}`}
              >
                <span className={styles.rowLabel}>{group.title}</span>
                <div className={styles.pills}>
                  {group.items.map((item) => {
                    const Icon = techIcons[item]
                    return (
                      <span key={item} className={styles.pill}>
                        {Icon && <Icon className={styles.pillIcon} aria-hidden="true" />}
                        {item}
                      </span>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default Tecnologias
