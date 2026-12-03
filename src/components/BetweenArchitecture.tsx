import { useTranslation } from '../i18n/I18nProvider'
import styles from '../styles/BetweenArchitecture.module.css'

const supabase = ['Auth', 'PostgreSQL + RLS', 'Realtime', 'Edge Functions', 'pg_cron'] as const

/** Static overview of how Between is wired; labels are product names, the caption is translated. */
function BetweenArchitecture() {
  const { t } = useTranslation()

  return (
    <figure className={styles.figure}>
      <div className={styles.flow}>
        <div className={styles.node}>
          <b>PWA</b>
          <span>Next.js 16 · React 19 · Service Worker</span>
        </div>
        <span className={styles.arrow} aria-hidden="true">⇄</span>
        <div className={styles.node}>
          <b>Vercel</b>
          <span>Server Components · Stripe</span>
        </div>
        <span className={styles.arrow} aria-hidden="true">⇄</span>
        <div className={`${styles.node} ${styles.nodeWide}`}>
          <b>Supabase</b>
          <ul className={styles.chips}>
            {supabase.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
        <span className={styles.arrow} aria-hidden="true">→</span>
        <div className={styles.node}>
          <b>Web Push · Email</b>
          <span>{t('details.archNotify')}</span>
        </div>
      </div>
      <figcaption className={styles.caption}>{t('details.archCaption')}</figcaption>
    </figure>
  )
}

export default BetweenArchitecture
