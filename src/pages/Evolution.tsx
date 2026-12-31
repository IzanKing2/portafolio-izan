import { useRef } from 'react'
import { useParams } from 'react-router-dom'
import { MotionConfig, motion } from 'framer-motion'
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi'
import { FaGithub } from 'react-icons/fa'
import CustomCursor from '../components/CustomCursor'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ImageCompare from '../components/ImageCompare'
import SEO from '../components/SEO'
import { I18nProvider, useTranslation } from '../i18n/I18nProvider'
import { isLocale, defaultLocale } from '../i18n/config'
import { useScrollProgress } from '../hooks/useScrollProgress'
import { comparison, getEvolution } from '../data/evolution'
import { reveal } from '../motion'
import styles from '../styles/Evolution.module.css'

const REPO = 'https://github.com/IzanKing2/portafolio-izan'

function EvolutionContent() {
  const { t, locale } = useTranslation()
  const stages = getEvolution(locale)
  const timelineRef = useRef<HTMLOListElement>(null)
  useScrollProgress(timelineRef)

  const formatDate = (date: string) =>
    new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}-01T00:00:00Z`))

  return (
    <>
      <SEO path="/evolution" title={t('evolution.seoTitle')} description={t('evolution.seoDescription')} />
      <CustomCursor />
      <Navbar />

      <main className={styles.page}>
        <header className={styles.head}>
          <a href={`/${locale}#about`} className={styles.back}>
            <FiArrowLeft /> {t('details.back')}
          </a>
          <span className={styles.eyebrow}>{t('evolution.eyebrow')}</span>
          <h1 className={styles.title}>{t('evolution.title')}</h1>
          <p className={styles.intro}>{t('evolution.intro')}</p>
        </header>

        <ImageCompare
          label={t('evolution.compareLabel')}
          before={{ src: comparison.before, alt: stages[0].alt, label: `v1 · ${formatDate(stages[0].date)}` }}
          after={{ src: comparison.after, alt: t('evolution.currentAlt'), label: t('evolution.now') }}
        />

        <ol ref={timelineRef} className={styles.timeline}>
          {stages.map((stage, i) => (
            <li key={stage.id} className={styles.stage}>
              <div className={styles.copy}>
                <p className={styles.meta}>
                  <span className={styles.version}>v{i + 1}</span>
                  <time dateTime={stage.date}>{formatDate(stage.date)}</time>
                </p>
                <h2 className={styles.name}>{stage.titulo}</h2>
                <ul className={styles.changes}>
                  {stage.cambios.map((change) => (
                    <li key={change}>{change}</li>
                  ))}
                </ul>
                <div className={styles.learned}>
                  <h3 className={styles.label}>{t('evolution.learned')}</h3>
                  <p>{stage.aprendido}</p>
                </div>
                <div className={styles.pills}>
                  {stage.stack.map((tech) => (
                    <span key={tech} className={styles.pill}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <motion.div className={styles.visual} {...reveal}>
                <img src={stage.image} alt={stage.alt} width={1280} height={800} loading="lazy" decoding="async" />
                <div className={styles.under}>
                  <p className={styles.fact}>
                    <b>{stage.dato.value}</b> {stage.dato.label}
                  </p>
                  {stage.commit && (
                    <a href={`${REPO}/tree/${stage.commit}`} target="_blank" rel="noopener noreferrer" className={styles.link}>
                      <FaGithub /> {t('evolution.viewCode')}
                    </a>
                  )}
                </div>
              </motion.div>
            </li>
          ))}
        </ol>

        <a href={`/${locale}/projects`} className={styles.link}>
          {t('projects.allDetails')} <FiArrowRight />
        </a>
      </main>

      <Footer />
    </>
  )
}

function Evolution() {
  const { lang } = useParams()
  const locale = isLocale(lang) ? lang : defaultLocale

  return (
    <I18nProvider locale={locale}>
      <MotionConfig reducedMotion="user">
        <EvolutionContent />
      </MotionConfig>
    </I18nProvider>
  )
}

export default Evolution
