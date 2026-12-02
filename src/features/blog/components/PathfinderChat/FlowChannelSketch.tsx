import type { ReactElement } from 'react'
import styles from './PathfinderChat.module.css'

export interface FlowChannelSketchProps {
  ariaLabel?: string
}

/**
 * Static redraw of the flow channel idea (after Csikszentmihalyi): skill on
 * the x-axis, challenge on the y-axis. A diagonal band is flow, above it is
 * anxiety (the pit), below it is boredom. Small steps climb the band.
 *
 * Embedded from markdown via `![alt](component:flow-channel-sketch)`.
 */
export default function FlowChannelSketch({
  ariaLabel = 'Flow channel: challenge rises with skill; too hard is anxiety, too easy is boredom',
}: FlowChannelSketchProps): ReactElement {
  // Staircase of nudges climbing the middle of the band.
  const stairs = [
    [60, 250],
    [96, 250],
    [96, 214],
    [132, 214],
    [132, 178],
    [168, 178],
    [168, 142],
    [204, 142],
    [204, 106],
    [240, 106],
    [240, 70],
  ]
    .map(([x, y]) => `${x},${y}`)
    .join(' ')

  return (
    <figure className={styles.sketchFigure}>
      <svg className={styles.sketch} viewBox="0 0 320 300" role="img" aria-label={ariaLabel}>
        <polygon points="40,20 260,20 40,230" className={styles.zoneAnxiety} />
        <polygon points="40,230 40,270 100,270 300,80 300,20 260,20" className={styles.zoneFlow} />
        <polygon points="100,270 300,270 300,80" className={styles.zoneBoredom} />
        <polyline points={stairs} className={styles.stairs} />
        <line x1="40" y1="270" x2="300" y2="270" className={styles.axis} />
        <line x1="40" y1="270" x2="40" y2="20" className={styles.axis} />
        <text x="170" y="292" className={styles.axisLabel}>
          skill →
        </text>
        <text x="16" y="150" className={styles.axisLabel} transform="rotate(-90 16 150)">
          challenge →
        </text>
        <text x="80" y="60" className={styles.zoneText}>
          anxiety: the pit
        </text>
        <text x="196" y="160" className={styles.zoneText} transform="rotate(-43 196 160)">
          flow: just out of reach
        </text>
        <text x="215" y="250" className={styles.zoneText}>
          boredom
        </text>
      </svg>
      <figcaption className={styles.caption}>
        Redrawn after Csikszentmihalyi&apos;s flow channel. Each small step up keeps you in the
        band.
      </figcaption>
    </figure>
  )
}
