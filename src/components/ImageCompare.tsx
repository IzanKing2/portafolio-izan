import { useState, type CSSProperties } from 'react'
import styles from '../styles/ImageCompare.module.css'

interface Shot {
  src: string
  alt: string
  label: string
}

interface Props {
  before: Shot
  after: Shot
  /** Accessible name of the slider. */
  label: string
}

/** Before/after slider. A native range input drives it, so keyboard and touch just work. */
function ImageCompare({ before, after, label }: Props) {
  const [split, setSplit] = useState(50)

  return (
    <div className={styles.frame} style={{ '--split': `${split}%` } as CSSProperties}>
      <img src={after.src} alt={after.alt} width={1280} height={800} className={styles.image} />
      <img src={before.src} alt={before.alt} width={1280} height={800} className={`${styles.image} ${styles.before}`} />
      <span className={`${styles.tag} ${styles.tagBefore}`}>{before.label}</span>
      <span className={`${styles.tag} ${styles.tagAfter}`}>{after.label}</span>
      <span className={styles.handle} aria-hidden="true" />
      <input
        type="range"
        min={0}
        max={100}
        value={split}
        onChange={(e) => setSplit(Number(e.target.value))}
        className={styles.range}
        aria-label={label}
      />
    </div>
  )
}

export default ImageCompare
