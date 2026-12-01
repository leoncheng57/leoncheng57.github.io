import { useCallback, useEffect, useRef, useState } from 'react'
import type { KeyboardEvent as ReactKeyboardEvent, PointerEvent as ReactPointerEvent, ReactElement } from 'react'
import { publicAssetUrl } from '../../../../utils/publicAssetUrl'
import CanvasNote from './CanvasNotes'
import { CANVAS_BOUNDS, CANVAS_ITEMS, CANVAS_ROWS } from './canvasData'
import type { Rect } from './canvasData'
import styles from './DesignCanvas.module.css'

interface View {
  x: number
  y: number
  z: number
}

const MIN_ZOOM = 0.04
const MAX_ZOOM = 2
const FALLBACK_SIZE = { w: 1200, h: 640 }
/** Title card (720) + gap (80) + one 1440 frame. */
const NARROW_ROW_WIDTH = 2240

function clampZoom(z: number): number {
  return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, z))
}

function fitView(rect: Rect, size: { w: number; h: number }, padding = 0.92): View {
  const z = clampZoom(Math.min(size.w / rect.w, size.h / rect.h) * padding)
  return {
    z,
    x: size.w / 2 - (rect.x + rect.w / 2) * z,
    y: size.h / 2 - (rect.y + rect.h / 2) * z,
  }
}

/** Zoom by `factor` keeping the screen point (sx, sy) fixed. */
function zoomAt(view: View, factor: number, sx: number, sy: number): View {
  const z = clampZoom(view.z * factor)
  const k = z / view.z
  return { z, x: sx - (sx - view.x) * k, y: sy - (sy - view.y) * k }
}

interface DesignCanvasProps {
  ariaLabel?: string
}

/**
 * A pannable, zoomable canvas in the style of a Claude Design: frames laid out
 * in rows, a frame name above each, row buttons to jump between topics.
 */
export default function DesignCanvas({ ariaLabel = 'Before/after design canvas' }: DesignCanvasProps): ReactElement {
  const viewportRef = useRef<HTMLDivElement>(null)
  const sizeRef = useRef(FALLBACK_SIZE)
  const pointers = useRef(new Map<number, { x: number; y: number }>())
  const pinch = useRef<{ dist: number; mx: number; my: number } | null>(null)
  const [expanded, setExpanded] = useState(false)
  const [view, setView] = useState<View>(() => fitView(CANVAS_ROWS[0].rect, FALLBACK_SIZE))
  const viewRef = useRef(view)
  viewRef.current = view

  const measure = useCallback(() => {
    const el = viewportRef.current
    if (el && el.clientWidth > 0 && el.clientHeight > 0) {
      sizeRef.current = { w: el.clientWidth, h: el.clientHeight }
    }
    return sizeRef.current
  }, [])

  const goTo = useCallback(
    (rect: Rect) => {
      const size = measure()
      // Phones: a whole row is unreadable, so show its title card + first frame instead.
      const narrow = size.w < 700 && rect.w > NARROW_ROW_WIDTH && rect.h <= 900
      setView(fitView(narrow ? { ...rect, w: NARROW_ROW_WIDTH } : rect, size))
    },
    [measure]
  )

  // First layout, and re-fit the current row target when the box resizes (e.g. expand).
  const lastTarget = useRef<Rect>(CANVAS_ROWS[0].rect)
  const jump = useCallback(
    (rect: Rect) => {
      lastTarget.current = rect
      goTo(rect)
    },
    [goTo]
  )

  useEffect(() => {
    goTo(lastTarget.current)
    const el = viewportRef.current
    if (!el || typeof ResizeObserver === 'undefined') return
    let prev = { ...sizeRef.current }
    const observer = new ResizeObserver(() => {
      const next = measure()
      if (Math.abs(next.w - prev.w) > 40 || Math.abs(next.h - prev.h) > 40) goTo(lastTarget.current)
      prev = { ...next }
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [expanded, goTo, measure])

  // Wheel: Ctrl/⌘ + wheel (and trackpad pinch) zooms; sideways or expanded scroll pans.
  useEffect(() => {
    const el = viewportRef.current
    if (!el) return
    const onWheel = (event: WheelEvent) => {
      const box = el.getBoundingClientRect()
      const sx = event.clientX - box.left
      const sy = event.clientY - box.top
      if (event.ctrlKey || event.metaKey) {
        event.preventDefault()
        setView((current) => zoomAt(current, Math.exp(-event.deltaY * 0.01), sx, sy))
        return
      }
      const sideways = Math.abs(event.deltaX) > Math.abs(event.deltaY)
      if (expanded || sideways) {
        event.preventDefault()
        setView((current) => ({ ...current, x: current.x - event.deltaX, y: current.y - event.deltaY }))
      }
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [expanded])

  useEffect(() => {
    if (!expanded) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setExpanded(false)
    }
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [expanded])

  const local = (event: ReactPointerEvent) => {
    const box = viewportRef.current!.getBoundingClientRect()
    return { x: event.clientX - box.left, y: event.clientY - box.top }
  }

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest('a, button')) return
    event.currentTarget.setPointerCapture?.(event.pointerId)
    pointers.current.set(event.pointerId, local(event))
    pinch.current = null
  }

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const prev = pointers.current.get(event.pointerId)
    if (!prev) return
    const next = local(event)
    pointers.current.set(event.pointerId, next)
    const points = [...pointers.current.values()]
    if (points.length === 1) {
      setView((current) => ({ ...current, x: current.x + next.x - prev.x, y: current.y + next.y - prev.y }))
      return
    }
    const [a, b] = points
    const dist = Math.hypot(a.x - b.x, a.y - b.y)
    const mx = (a.x + b.x) / 2
    const my = (a.y + b.y) / 2
    const last = pinch.current
    pinch.current = { dist, mx, my }
    if (!last || last.dist === 0) return
    setView((current) => {
      const zoomed = zoomAt(current, dist / last.dist, mx, my)
      return { ...zoomed, x: zoomed.x + mx - last.mx, y: zoomed.y + my - last.my }
    })
  }

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    pointers.current.delete(event.pointerId)
    pinch.current = null
  }

  const zoomCenter = (factor: number) => {
    const { w, h } = measure()
    setView((current) => zoomAt(current, factor, w / 2, h / 2))
  }

  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const step = 80
    const moves: Record<string, [number, number]> = {
      ArrowLeft: [step, 0],
      ArrowRight: [-step, 0],
      ArrowUp: [0, step],
      ArrowDown: [0, -step],
    }
    if (moves[event.key]) {
      event.preventDefault()
      const [dx, dy] = moves[event.key]
      setView((current) => ({ ...current, x: current.x + dx, y: current.y + dy }))
    } else if (event.key === '+' || event.key === '=') {
      zoomCenter(1.25)
    } else if (event.key === '-') {
      zoomCenter(0.8)
    } else if (event.key === '0') {
      jump(CANVAS_BOUNDS)
    }
  }

  // Constant 13px on screen, capped so labels never spill into the row above when zoomed far out.
  const labelSize = Math.min(13 / view.z, 64)

  return (
    <div className={expanded ? `${styles.shell} ${styles.expanded}` : styles.shell} data-testid="design-canvas">
      <div className={styles.toolbar}>
        <div className={styles.rows} role="group" aria-label="Jump to row">
          {CANVAS_ROWS.map((row) => (
            <button key={row.id} type="button" className={styles.chip} onClick={() => jump(row.rect)}>
              {row.label}
            </button>
          ))}
          <button type="button" className={styles.chip} onClick={() => jump(CANVAS_BOUNDS)}>
            All
          </button>
        </div>
        <div className={styles.zoom}>
          <button type="button" className={styles.icon} aria-label="Zoom out" onClick={() => zoomCenter(0.8)}>
            −
          </button>
          <span className={styles.percent} aria-live="polite" data-testid="zoom-level">
            {Math.round(view.z * 100)}%
          </span>
          <button type="button" className={styles.icon} aria-label="Zoom in" onClick={() => zoomCenter(1.25)}>
            +
          </button>
          <button
            type="button"
            className={styles.icon}
            aria-label={expanded ? 'Exit full screen' : 'Full screen'}
            aria-pressed={expanded}
            onClick={() => setExpanded((current) => !current)}
          >
            {expanded ? '✕' : '⤢'}
          </button>
        </div>
      </div>
      <div
        ref={viewportRef}
        className={styles.viewport}
        role="region"
        aria-label={ariaLabel}
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
      >
        <div
          className={styles.world}
          style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.z})` }}
        >
          {CANVAS_ITEMS.map((item) => (
            <div
              key={item.id}
              className={styles.frame}
              style={{ left: item.x, top: item.y, width: item.w, height: item.h }}
              onDoubleClick={() => jump(item)}
            >
              <span className={styles.frameLabel} style={{ fontSize: labelSize, top: -labelSize * 1.6, maxWidth: item.w }}>
                {item.title}
              </span>
              {item.kind === 'image' ? (
                <img
                  src={publicAssetUrl(item.src)}
                  alt={item.alt}
                  width={item.w}
                  height={item.h}
                  draggable={false}
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <CanvasNote note={item.note} />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
