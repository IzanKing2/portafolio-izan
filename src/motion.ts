/** Shared motion values. Keep in sync with the --ease-* / --dur-* tokens in index.css. */
export const EASE_OUT = [0.23, 1, 0.32, 1] as const

/** One entrance per block, the first time it scrolls into view. */
export const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.5, ease: EASE_OUT },
}
