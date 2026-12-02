import { useEffect, useRef, useState } from 'react'
import type { ReactElement } from 'react'
import { CHAT_SCRIPT, CHAT_TOPIC, LEAP_MESSAGE, TOTAL_RINGS } from './chatData'
import type { ChatMessage } from './chatData'
import styles from './PathfinderChat.module.css'

/** Pause before the learner's reply (time to read the AI message). */
const READ_DELAY_MS = 1300
/** Typing dots before an ordinary AI message. */
const TYPING_DELAY_MS = 650
/** The one long turn gap. */
const GAP_DELAY_MS = 2000

function delayFor(message: ChatMessage): number {
  if (message.from === 'you') return READ_DELAY_MS
  return message.gapBefore ? GAP_DELAY_MS : TYPING_DELAY_MS
}

export interface PathfinderChatProps {
  ariaLabel?: string
}

/**
 * A simulated pathfinder chat beside a circle of "what you know". Each AI
 * step that teaches something grows the circle one ring. The first message
 * is shown from the start; the rest play on their own once the figure
 * scrolls into view, with back, play/pause and next controls. "Leap" swaps
 * in a too-far reply and drops a marker into the pit.
 *
 * Embedded from markdown via `![alt](component:pathfinder-chat)` — see
 * BLOG_EMBEDS in BlogPostRoute.
 */
export default function PathfinderChat({
  ariaLabel = 'A simulated pathfinder chat growing a circle of what you know',
}: PathfinderChatProps): ReactElement {
  const [shown, setShown] = useState(1)
  const [playing, setPlaying] = useState(false)
  const [leapt, setLeapt] = useState(false)
  const [started, setStarted] = useState(false)
  const rootRef = useRef<HTMLElement>(null)
  const logRef = useRef<HTMLOListElement>(null)

  const atEnd = shown >= CHAT_SCRIPT.length
  const next = atEnd ? undefined : CHAT_SCRIPT[shown]
  const typing = playing && !leapt && next?.from === 'ai'

  // Start once the figure scrolls into view.
  useEffect(() => {
    if (started) return
    const node = rootRef.current
    if (!node || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setStarted(true)
          setPlaying(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [started])

  // Reveal one message per tick while playing.
  useEffect(() => {
    if (!playing || leapt) return
    if (!next) {
      setPlaying(false)
      return
    }
    const timer = window.setTimeout(() => setShown((count) => count + 1), delayFor(next))
    return () => window.clearTimeout(timer)
  }, [playing, leapt, next])

  // Keep the newest message in view inside the chat log only.
  useEffect(() => {
    const log = logRef.current
    if (log) log.scrollTop = log.scrollHeight
  }, [shown, typing, leapt])

  const messages: ChatMessage[] = CHAT_SCRIPT.slice(0, shown)
  const lastRing = messages.at(-1)?.ring ?? 0
  if (leapt) messages.push(LEAP_MESSAGE)

  const stepTo = (count: number): void => {
    setPlaying(false)
    setLeapt(false)
    setShown(Math.max(1, Math.min(CHAT_SCRIPT.length, count)))
  }

  const togglePlay = (): void => {
    if (leapt) {
      setLeapt(false)
      setPlaying(true)
      return
    }
    if (atEnd) {
      setShown(1)
      setPlaying(true)
      return
    }
    setPlaying((value) => !value)
  }

  const leap = (): void => {
    setPlaying(false)
    setLeapt(true)
  }

  return (
    <section ref={rootRef} className={styles.figure} aria-label={ariaLabel}>
      <header className={styles.windowBar}>
        <span className={styles.windowTitle}>🧭 Pathfinder</span>
        <span className={styles.windowTopic}>{CHAT_TOPIC}</span>
        <span className={styles.progress} aria-label={`Step ${lastRing} of ${TOTAL_RINGS}`}>
          {Array.from({ length: TOTAL_RINGS }, (_, index) => (
            <span
              key={index}
              className={`${styles.progressDot} ${index < lastRing ? styles.progressDotOn : ''}`}
            />
          ))}
        </span>
      </header>

      <div className={styles.layout}>
        <ol ref={logRef} className={styles.log} aria-live="polite">
          {messages.map((message) => (
            <li
              key={message.id}
              className={`${styles.bubble} ${
                message.from === 'ai' ? styles.bubbleAi : styles.bubbleYou
              } ${message.id === 'leap' ? styles.bubbleLeap : ''} ${
                message.pivot ? styles.bubblePivot : ''
              }`}
            >
              {message.pivot && <span className={styles.pivotTag}>↪ pivot</span>}
              {message.text}
            </li>
          ))}
          {typing && (
            <li className={`${styles.bubble} ${styles.bubbleAi} ${styles.typing}`}>
              <span className={styles.dots} aria-label="thinking">
                <span />
                <span />
                <span />
              </span>
              {next?.gapBefore && (
                <span className={styles.gapNote}>The turn gap: this is where flow can break.</span>
              )}
            </li>
          )}
        </ol>

        <KnownCircle knownRings={lastRing} leapt={leapt} />
      </div>

      <div className={styles.controls} role="group" aria-label="Chat controls">
        <button
          type="button"
          className={styles.iconButton}
          onClick={() => stepTo(shown - 1)}
          disabled={shown <= 1 && !leapt}
          aria-label="Back"
        >
          ◀
        </button>
        <button
          type="button"
          className={`${styles.iconButton} ${styles.playButton}`}
          onClick={togglePlay}
          aria-label={playing ? 'Pause' : atEnd && !leapt ? 'Replay' : 'Play'}
        >
          {playing ? '❚❚' : atEnd && !leapt ? '↻' : '▶'}
        </button>
        <button
          type="button"
          className={styles.iconButton}
          onClick={() => stepTo(shown + 1)}
          disabled={atEnd && !leapt}
          aria-label="Next"
        >
          ▶▶
        </button>
        <span className={styles.caption}>
          {leapt
            ? 'Too far: it lands in the pit. Eyes glaze over.'
            : 'Each step that lands grows the circle one ring.'}
        </span>
        <button type="button" className={styles.leapButton} onClick={leap} disabled={leapt}>
          Leap ⤴
        </button>
      </div>
    </section>
  )
}

interface KnownCircleProps {
  knownRings: number
  leapt: boolean
}

const CENTER = 110
const RING_STEP = 15
const BASE_RADIUS = 12

/** The circle of what you know: known core, a thin edge, the pit outside. */
export function KnownCircle({ knownRings, leapt }: KnownCircleProps): ReactElement {
  const knownRadius = BASE_RADIUS + knownRings * RING_STEP
  const edgeRadius = knownRadius + RING_STEP * 0.8
  const maxRadius = BASE_RADIUS + (TOTAL_RINGS + 1) * RING_STEP

  return (
    <div className={styles.circleWrap}>
      <svg
        className={styles.circle}
        viewBox="0 0 220 220"
        role="img"
        aria-label={`What you know: ${knownRings} of ${TOTAL_RINGS} rings${
          leapt ? ', and a leap into the pit' : ''
        }`}
      >
        <circle cx={CENTER} cy={CENTER} r={maxRadius} className={styles.horizon} />
        <g key={knownRings} className={styles.grow}>
          <circle cx={CENTER} cy={CENTER} r={edgeRadius} className={styles.edge} />
          <circle cx={CENTER} cy={CENTER} r={knownRadius} className={styles.known} />
        </g>
        {Array.from({ length: knownRings }, (_, index) => (
          <circle
            key={index}
            cx={CENTER}
            cy={CENTER}
            r={BASE_RADIUS + (index + 1) * RING_STEP}
            className={styles.ringLine}
          />
        ))}
        {leapt && (
          <g className={styles.leapMarker}>
            <line x1={CENTER} y1={CENTER} x2="200" y2="22" />
            <circle cx="200" cy="22" r="7" />
          </g>
        )}
      </svg>
      <ul className={styles.legend}>
        <li>
          <span className={`${styles.swatch} ${styles.swatchKnown}`} />
          known
        </li>
        <li>
          <span className={`${styles.swatch} ${styles.swatchEdge}`} />
          just out of reach
        </li>
        <li>
          <span className={`${styles.swatch} ${styles.swatchPit}`} />
          the pit
        </li>
      </ul>
    </div>
  )
}
