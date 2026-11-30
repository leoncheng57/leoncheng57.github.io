import type { ReactElement } from 'react'
import styles from './QuickVerdictSketch.module.css'

export interface QuickVerdictSketchProps {
  ariaLabel?: string
}

/**
 * Static figure: each line is a train of thought over time. Two parallel
 * streams are ruled out; a distraction gets one of three quick verdicts.
 *
 * Embedded from markdown via `![alt](component:quick-verdict-sketch)`.
 */
export default function QuickVerdictSketch({
  ariaLabel = 'One stream at a time: the quick verdict',
}: QuickVerdictSketchProps): ReactElement {
  return (
    <figure className={styles.figure}>
      <div className={styles.scroll}>
        <svg viewBox="0 0 720 370" role="img" aria-label={ariaLabel} className={styles.svg}>
          <text className={`${styles.tag} ${styles.bad}`} x="20" y="22">
            ✗ NEVER
          </text>
          <path className={`${styles.line} ${styles.badLine}`} d="M20,70 H190 Q204,70 206,58 Q208,46 230,45 H450" />
          <path className={`${styles.line} ${styles.badLine}`} d="M206,70 Q214,76 240,75 H450" />
          <text className={styles.label} x="480" y="58">
            Two streams in parallel
          </text>
          <text className={styles.sub} x="480" y="76">
            works for a bit, then breaks; tiring
          </text>

          <text className={`${styles.tag} ${styles.good}`} x="20" y="122">
            ✓ QUICK VERDICT, PICK ONE
          </text>
          <path className={styles.line} d="M20,150 H200 M200,142 V158" />
          <path className={styles.line} d="M200,182 H450 M200,174 V190" />
          <text className={styles.label} x="480" y="158">
            1 · Switch
          </text>
          <text className={styles.sub} x="480" y="176">
            find a stopping point, then start the new one
          </text>

          <path className={styles.line} d="M20,240 H450" />
          <path className={styles.line} d="M200,240 L214,262" />
          <rect className={styles.line} x="208" y="262" width="16" height="12" rx="2" />
          <path className={styles.line} d="M330,276 H450" strokeDasharray="5 6" />
          <text className={styles.label} x="480" y="246">
            2 · Note it
          </text>
          <text className={styles.sub} x="480" y="264">
            write it down; its own stream later
          </text>

          <path className={styles.line} d="M20,330 H450" />
          <path className={styles.line} d="M200,330 q-4,-14 6,-14 q8,0 2,14" />
          <text className={styles.label} x="480" y="328">
            3 · Drop it
          </text>
          <text className={styles.sub} x="480" y="346">
            noticed, not followed
          </text>
        </svg>
      </div>
      <figcaption className={styles.caption}>
        Each line is a train of thought over time, left to right.
      </figcaption>
    </figure>
  )
}
