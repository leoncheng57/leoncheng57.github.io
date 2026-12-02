import { useEffect, useRef, useState } from 'react'
import type { ReactElement } from 'react'
import { CHAT_SCRIPT, LEAP_MESSAGE, TOTAL_RINGS } from './chatData'
import type { ChatMessage } from './chatData'
import styles from './PathfinderChat.module.css'

const STEP_DELAY_MS = 1800
const GAP_DELAY_MS = 2600

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
}

export interface PathfinderChatProps {
  ariaLabel?: string
  /** Start playing on mount instead of when scrolled into view (tests). */
  autoStart?: boolean
}

/**
 * A simulated pathfinder chat beside a circle of "what you know". Each AI
 * step that teaches something grows the circle one ring. It plays on its
 * own once scrolled into view (unless the reader prefers reduced motion),
 * with pause, back and next controls. "Leap" swaps in a too-far reply and
 * drops the marker into the pit.
 *
 * Embedded from markdown via `![alt](component:pathfinder-chat)` — see
 * BLOG_EMBEDS in BlogPostRoute.
 */
export default function PathfinderChat({
  ariaLabel = 'A simulated pathfinder chat growing a circle of what you know',
  autoStart = false,
}: PathfinderChatProps): ReactElement {
  const [shown, setShown] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [thinking, setThinking] = useState(false)
  const [leapt, setLeapt] = useState(false)
  const [started, setStarted] = useState(false)
  const rootRef = useRef<HTMLElement>(null)
  const logRef = useRef<HTMLOListElement>(null)

  const atEnd = shown >= CHAT_SCRIPT.length

  // Start once the figure scrolls into view.
  useEffect(() => {
    if (started) return
    if (autoStart) {
      setStarted(true)
      setPlaying(!prefersReducedMotion())
      return
    }
    const node = rootRef.current
    if (!node || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setStarted(true)
          setPlaying(!prefersReducedMotion())
          observer.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [autoStart, started])

  // Advance one message per tick while playing.
  useEffect(() => {
    if (!playing || leapt) return
    if (atEnd) {
      setPlaying(false)
      return
    }
    const next = CHAT_SCRIPT[shown]
    if (next.gapBefore) setThinking(true)
    const timer = window.setTimeout(
      () => {
        setThinking(false)
        setShown((count) => count + 1)
      },
      next.gapBefore ? GAP_DELAY_MS : STEP_DELAY_MS,
    )
    return () => window.clearTimeout(timer)
  }, [playing, shown, atEnd, leapt])

  // Keep the newest message in view inside the chat log only.
  useEffect(() => {
    const log = logRef.current
    if (log) log.scrollTop = log.scrollHeight
  }, [shown, thinking, leapt])

  const messages: ChatMessage[] = CHAT_SCRIPT.slice(0, shown)
  if (leapt) messages.push(LEAP_MESSAGE)
  const knownRings = leapt
    ? (messages[messages.length - 2]?.ring ?? 1)
    : (messages.at(-1)?.ring ?? 0)

  const stepTo = (count: number): void => {
    setPlaying(false)
    setThinking(false)
    setLeapt(false)
    setShown(Math.max(0, Math.min(CHAT_SCRIPT.length, count)))
  }

  const replay = (): void => {
    setLeapt(false)
    setThinking(false)
    setShown(0)
    setPlaying(true)
  }

  const leap = (): void => {
    setPlaying(false)
    setThinking(false)
    setShown((count) => Math.max(count, 1))
    setLeapt(true)
  }

  return (
    <section ref={rootRef} className={styles.figure} aria-label={ariaLabel}>
      <div className={styles.layout}>
        <div className={styles.chat}>
          <ol ref={logRef} className={styles.log} aria-live="polite">
            {messages.map((message) => (
              <li
                key={message.id}
                className={`${styles.bubble} ${
                  message.from === 'ai' ? styles.bubbleAi : styles.bubbleYou
                } ${message.id === 'leap' ? styles.bubbleLeap : ''}`}
              >
                <span className={styles.speaker}>{message.from === 'ai' ? 'AI' : 'You'}</span>
                {message.text}
              </li>
            ))}
            {thinking && (
              <li className={`${styles.bubble} ${styles.bubbleAi} ${styles.thinking}`}>
                <span className={styles.speaker}>AI</span>
                <span className={styles.dots} aria-label="thinking">
                  <span />
                  <span />
                  <span />
                </span>
                <span className={styles.gapNote}>The turn gap: this is where flow can break.</span>
              </li>
            )}
            {messages.length === 0 && !thinking && (
              <li className={styles.empty}>Press play to start the chat.</li>
            )}
          </ol>

          <div className={styles.controls} role="group" aria-label="Chat controls">
            <button type="button" onClick={() => stepTo(shown - 1)} disabled={shown === 0}>
              ◀ Back
            </button>
            {atEnd && !leapt ? (
              <button type="button" onClick={replay}>
                ↻ Replay
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  if (leapt) {
                    setLeapt(false)
                    setPlaying(true)
                  } else {
                    setPlaying((value) => !value)
                  }
                }}
                aria-pressed={playing}
              >
                {playing ? '❚❚ Pause' : '▶ Play'}
              </button>
            )}
            <button type="button" onClick={() => stepTo(shown + 1)} disabled={atEnd && !leapt}>
              Next ▶
            </button>
            <button type="button" className={styles.leapButton} onClick={leap} disabled={leapt}>
              Leap ⤴
            </button>
          </div>
        </div>

        <KnownCircle knownRings={knownRings} leapt={leapt} />
      </div>
      <p className={styles.caption}>
        {leapt
          ? 'Too far: the reply lands in the pit, past the edge of what you know. Eyes glaze over.'
          : 'Each step that lands grows the circle one ring. The thin edge is "just out of reach".'}
      </p>
    </section>
  )
}

interface KnownCircleProps {
  knownRings: number
  leapt: boolean
}

const CENTER = 120
const RING_STEP = 16
const BASE_RADIUS = 14

/** The circle of what you know: known core, a thin edge, the pit outside. */
export function KnownCircle({ knownRings, leapt }: KnownCircleProps): ReactElement {
  const knownRadius = BASE_RADIUS + knownRings * RING_STEP
  const edgeRadius = knownRadius + RING_STEP
  const maxRadius = BASE_RADIUS + (TOTAL_RINGS + 1) * RING_STEP

  return (
    <svg
      className={styles.circle}
      viewBox="0 0 240 240"
      role="img"
      aria-label={`What you know: ${knownRings} of ${TOTAL_RINGS} rings${
        leapt ? ', and a leap into the pit' : ''
      }`}
    >
      <rect x="0" y="0" width="240" height="240" rx="12" className={styles.pit} />
      <text x="12" y="22" className={styles.zoneLabel}>
        the pit (too far)
      </text>
      <circle cx={CENTER} cy={CENTER} r={maxRadius} className={styles.horizon} />
      <circle cx={CENTER} cy={CENTER} r={edgeRadius} className={styles.edge} />
      <circle cx={CENTER} cy={CENTER} r={knownRadius} className={styles.known} />
      {Array.from({ length: knownRings }, (_, index) => (
        <circle
          key={index}
          cx={CENTER}
          cy={CENTER}
          r={BASE_RADIUS + (index + 1) * RING_STEP}
          className={styles.ringLine}
        />
      ))}
      <text x={CENTER} y={CENTER + 4} className={styles.centerLabel}>
        known
      </text>
      <text x={CENTER} y={CENTER - knownRadius - 4} className={styles.edgeLabel}>
        just out of reach
      </text>
      {leapt && (
        <g className={styles.leapMarker}>
          <line x1={CENTER} y1={CENTER} x2="214" y2="214" />
          <circle cx="214" cy="214" r="7" />
        </g>
      )}
    </svg>
  )
}
