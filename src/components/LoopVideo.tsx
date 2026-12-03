import { useEffect, useRef } from 'react'
import styles from '../styles/LoopVideo.module.css'

interface LoopVideoProps {
  src: string
  poster: string
  label: string
}

/**
 * Muted looping clip that only plays while it is on screen. With reduced
 * motion it stays on the poster and shows native controls instead.
 */
function LoopVideo({ src, poster, label }: LoopVideoProps) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.controls = true
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void video.play().catch(() => {})
        else video.pause()
      },
      { threshold: 0.4 }
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  return (
    <video
      ref={ref}
      className={styles.video}
      src={src}
      poster={poster}
      aria-label={label}
      muted
      loop
      playsInline
      preload="none"
    />
  )
}

export default LoopVideo
