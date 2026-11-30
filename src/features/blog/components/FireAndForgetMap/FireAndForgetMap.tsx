import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, PointerEvent as ReactPointerEvent, ReactElement } from 'react'
import { CANVAS, CLUSTERS, EDGES, NODES } from './mapData'
import type { MapNode } from './mapData'
import styles from './FireAndForgetMap.module.css'

type Positions = Record<string, { x: number; y: number }>

const HOME: Positions = Object.fromEntries(NODES.map((n) => [n.id, { x: n.x, y: n.y }]))
const MIN_ZOOM = 0.25
const MAX_ZOOM = 2.5
const DRAG_THRESHOLD = 6

function edgeGeometry(a: { x: number; y: number }, b: { x: number; y: number }) {
  const mx = (a.x + b.x) / 2
  const my = (a.y + b.y) / 2
  const dx = b.x - a.x
  const dy = b.y - a.y
  const len = Math.hypot(dx, dy) || 1
  const cx = mx - (dy / len) * 28
  const cy = my + (dx / len) * 28
  return {
    d: `M${a.x},${a.y} Q${cx},${cy} ${b.x},${b.y}`,
    labelX: (mx + cx) / 2,
    labelY: (my + cy) / 2 + 4,
  }
}

export interface FireAndForgetMapProps {
  ariaLabel?: string
}

interface Gesture {
  nodeId: string | null
  lastX: number
  lastY: number
  moved: number
}

/**
 * Pan/zoom mind map for the fire-and-forget post. Drag the background to pan,
 * pinch or Ctrl+scroll to zoom, drag a box to move it, tap a box to open it.
 *
 * Embedded from markdown via `![alt](component:fire-and-forget-map)` —
 * see BLOG_EMBEDS in BlogPostRoute.
 */
export default function FireAndForgetMap({
  ariaLabel = 'Fire-and-forget mind map',
}: FireAndForgetMapProps): ReactElement {
  const wrapRef = useRef<HTMLDivElement>(null)
  const [view, setView] = useState({ k: 0.6, x: 0, y: 0 })
  const viewRef = useRef(view)
  viewRef.current = view
  const [positions, setPositions] = useState<Positions>(HOME)
  const [selected, setSelected] = useState<string | null>(null)
  const [dragging, setDragging] = useState<string | null>(null)
  const touched = useRef(false)
  const pointers = useRef(new Map<number, { x: number; y: number }>())
  const gesture = useRef<Gesture | null>(null)
  const pinch = useRef<{ d: number; mx: number; my: number } | null>(null)
  const suppressClick = useRef(false)

  const local = useCallback((clientX: number, clientY: number) => {
    const rect = wrapRef.current?.getBoundingClientRect()
    return { x: clientX - (rect?.left ?? 0), y: clientY - (rect?.top ?? 0) }
  }, [])

  const fit = useCallback(() => {
    const wrap = wrapRef.current
    if (!wrap || !wrap.clientWidth) return
    const pad = 24
    const k = Math.max(
      MIN_ZOOM,
      Math.min(
        1.1,
        (wrap.clientWidth - pad * 2) / CANVAS.width,
        (wrap.clientHeight - pad * 2) / CANVAS.height
      )
    )
    setView({
      k,
      x: (wrap.clientWidth - CANVAS.width * k) / 2,
      y: (wrap.clientHeight - CANVAS.height * k) / 2,
    })
  }, [])

  const zoomAt = useCallback((factor: number, cx: number, cy: number) => {
    touched.current = true
    setView((v) => {
      const k = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, v.k * factor))
      const f = k / v.k
      return { k, x: cx - (cx - v.x) * f, y: cy - (cy - v.y) * f }
    })
  }, [])

  useLayoutEffect(() => {
    fit()
    const onResize = () => {
      if (!touched.current) fit()
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [fit])

  // Wheel: scroll pans, Ctrl/Cmd+scroll (and trackpad pinch) zooms.
  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return
    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      const p = local(e.clientX, e.clientY)
      if (e.ctrlKey || e.metaKey) {
        zoomAt(Math.exp(-e.deltaY * 0.01), p.x, p.y)
      } else {
        touched.current = true
        setView((v) => ({ ...v, x: v.x - e.deltaX, y: v.y - e.deltaY }))
      }
    }
    wrap.addEventListener('wheel', onWheel, { passive: false })
    return () => wrap.removeEventListener('wheel', onWheel)
  }, [local, zoomAt])

  // Pointer moves are tracked on window so a drag can leave the map.
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!pointers.current.has(e.pointerId)) return
      const p = local(e.clientX, e.clientY)
      pointers.current.set(e.pointerId, p)

      if (pinch.current && pointers.current.size >= 2) {
        const [a, b] = Array.from(pointers.current.values())
        const d = Math.hypot(a.x - b.x, a.y - b.y)
        const mx = (a.x + b.x) / 2
        const my = (a.y + b.y) / 2
        const prev = pinch.current
        setView((v) => ({ ...v, x: v.x + mx - prev.mx, y: v.y + my - prev.my }))
        zoomAt(d / (prev.d || d), mx, my)
        pinch.current = { d, mx, my }
        return
      }

      const g = gesture.current
      if (!g) return
      const dx = p.x - g.lastX
      const dy = p.y - g.lastY
      g.lastX = p.x
      g.lastY = p.y
      g.moved += Math.abs(dx) + Math.abs(dy)
      if (g.moved < DRAG_THRESHOLD) return
      touched.current = true
      if (g.nodeId) {
        const id = g.nodeId
        setDragging(id)
        const k = viewRef.current.k
        setPositions((pos) => ({
          ...pos,
          [id]: { x: pos[id].x + dx / k, y: pos[id].y + dy / k },
        }))
      } else {
        setView((v) => ({ ...v, x: v.x + dx, y: v.y + dy }))
      }
    }
    const onUp = (e: PointerEvent) => {
      if (!pointers.current.has(e.pointerId)) return
      pointers.current.delete(e.pointerId)
      if (pointers.current.size < 2) pinch.current = null
      if (gesture.current && gesture.current.moved >= DRAG_THRESHOLD) suppressClick.current = true
      if (pointers.current.size === 0) {
        gesture.current = null
        setDragging(null)
      }
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
    }
  }, [local, zoomAt])

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement
    if (target.closest(`.${styles.controls}`) || target.closest(`.${styles.legend}`)) return
    if (e.pointerType === 'mouse' && e.button !== 0) return
    suppressClick.current = false
    const p = local(e.clientX, e.clientY)
    pointers.current.set(e.pointerId, p)
    if (pointers.current.size === 1) {
      const nodeEl = target.closest<HTMLElement>('[data-node-id]')
      gesture.current = { nodeId: nodeEl?.dataset.nodeId ?? null, lastX: p.x, lastY: p.y, moved: 0 }
    } else if (pointers.current.size === 2) {
      const [a, b] = Array.from(pointers.current.values())
      pinch.current = { d: Math.hypot(a.x - b.x, a.y - b.y), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 }
      gesture.current = null
      suppressClick.current = true
    }
  }

  const openNode = (id: string) => {
    if (suppressClick.current) {
      suppressClick.current = false
      return
    }
    setSelected(id)
  }

  const zoomCenter = (factor: number) => {
    const wrap = wrapRef.current
    if (!wrap) return
    zoomAt(factor, wrap.clientWidth / 2, wrap.clientHeight / 2)
  }

  const reset = () => {
    setPositions(HOME)
    touched.current = false
    fit()
  }

  const selectedNode = NODES.find((n) => n.id === selected) ?? null
  const related = new Set<string>()
  if (selected) {
    EDGES.forEach(([a, b]) => {
      if (a === selected) related.add(b)
      if (b === selected) related.add(a)
    })
  }

  return (
    <section className={styles.figure} aria-label={ariaLabel}>
      <div
        ref={wrapRef}
        className={`${styles.map} ${dragging ? styles.mapDragging : ''}`}
        onPointerDown={onPointerDown}
      >
        <div
          className={styles.canvas}
          style={{
            width: CANVAS.width,
            height: CANVAS.height,
            transform: `translate(${view.x}px, ${view.y}px) scale(${view.k})`,
          }}
        >
          <svg
            className={styles.edges}
            width={CANVAS.width}
            height={CANVAS.height}
            viewBox={`0 0 ${CANVAS.width} ${CANVAS.height}`}
            aria-hidden="true"
          >
            {EDGES.map(([a, b, label]) => {
              const g = edgeGeometry(positions[a], positions[b])
              const hot = selected !== null && (a === selected || b === selected)
              return (
                <g key={`${a}-${b}`}>
                  <path d={g.d} className={`${styles.edge} ${hot ? styles.edgeHot : ''}`} />
                  <text
                    x={g.labelX}
                    y={g.labelY}
                    textAnchor="middle"
                    className={`${styles.edgeLabel} ${hot ? styles.edgeLabelShow : ''}`}
                  >
                    {label}
                  </text>
                </g>
              )
            })}
          </svg>

          {Object.entries(CLUSTERS).map(([id, c]) =>
            c.label ? (
              <span
                key={id}
                className={styles.clusterLabel}
                style={{ left: c.label.x, top: c.label.y, color: c.color }}
              >
                {c.name}
              </span>
            ) : null
          )}

          {NODES.map((n) => {
            const pos = positions[n.id]
            const dim = selected !== null && n.id !== selected && !related.has(n.id)
            return (
              <button
                key={n.id}
                type="button"
                data-node-id={n.id}
                className={[
                  styles.node,
                  n.cluster === 'core' ? styles.nodeCore : '',
                  dragging === n.id ? styles.nodeDragging : '',
                  dim ? styles.dimmed : '',
                ].join(' ')}
                style={{ left: pos.x, top: pos.y, '--k': CLUSTERS[n.cluster].color } as CSSProperties}
                onClick={() => openNode(n.id)}
              >
                {n.cluster !== 'core' && <span className={styles.kind}>{CLUSTERS[n.cluster].name}</span>}
                {n.title}
              </button>
            )
          })}
        </div>

        <details className={styles.legend}>
          <summary>Legend</summary>
          <ul>
            {Object.entries(CLUSTERS).map(([id, c]) => (
              <li key={id} style={{ '--k': c.color } as CSSProperties}>
                {c.name}
              </li>
            ))}
          </ul>
        </details>

        <div className={styles.controls} aria-label="Map controls">
          <button type="button" aria-label="Zoom in" onClick={() => zoomCenter(1.25)}>
            +
          </button>
          <button type="button" aria-label="Zoom out" onClick={() => zoomCenter(0.8)}>
            −
          </button>
          <button type="button" className={styles.textButton} aria-label="Fit the whole map" onClick={() => { touched.current = false; fit() }}>
            Fit
          </button>
          <button type="button" className={styles.textButton} aria-label="Put boxes back in place" onClick={reset}>
            Reset
          </button>
        </div>

        <p className={styles.hint}>Drag to pan · pinch or Ctrl+scroll to zoom · tap a box to open it</p>
      </div>

      {selectedNode && <NodeModal node={selectedNode} onClose={() => setSelected(null)} />}
    </section>
  )
}

function NodeModal({ node, onClose }: { node: MapNode; onClose: () => void }): ReactElement {
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const cluster = CLUSTERS[node.cluster]
  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="ffm-modal-title"
        style={{ '--k': cluster.color } as CSSProperties}
        onClick={(e) => e.stopPropagation()}
      >
        <button ref={closeRef} type="button" className={styles.close} aria-label="Close" onClick={onClose}>
          ✕
        </button>
        {node.cluster !== 'core' && <span className={styles.chip}>{cluster.name}</span>}
        <h3 id="ffm-modal-title" className={styles.modalTitle}>
          {node.title}
        </h3>
        <p>{node.body}</p>
        {node.quote && (
          <>
            <p className={styles.modalLabel}>From my notes</p>
            <blockquote className={styles.quote}>{node.quote}</blockquote>
          </>
        )}
        {node.link && (
          <p>
            <a href={node.link.href}>{node.link.text} →</a>
          </p>
        )}
      </div>
    </div>
  )
}
