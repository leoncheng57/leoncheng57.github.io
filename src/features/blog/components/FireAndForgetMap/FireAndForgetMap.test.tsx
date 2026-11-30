import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import FireAndForgetMap from './FireAndForgetMap'
import QuickVerdictSketch from './QuickVerdictSketch'
import { EDGES, NODES } from './mapData'

describe('FireAndForgetMap', () => {
  it('renders every idea box and the map controls', () => {
    render(<FireAndForgetMap />)

    expect(screen.getByRole('region', { name: 'Fire-and-forget mind map' })).toBeInTheDocument()
    NODES.forEach((node) => {
      expect(screen.getByRole('button', { name: new RegExp(node.title.slice(0, 20)) })).toBeInTheDocument()
    })
    expect(screen.getByRole('button', { name: 'Zoom in' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Fit the whole map' })).toBeInTheDocument()
  })

  it('opens a box in a dialog and closes it with Escape', async () => {
    const user = userEvent.setup()
    render(<FireAndForgetMap />)

    await user.click(screen.getByRole('button', { name: /One Slack thread per session/ }))
    const dialog = screen.getByRole('dialog', { name: 'One Slack thread per session' })
    expect(dialog).toHaveTextContent('Silence means it is still running')
    expect(screen.getByRole('link', { name: /The Cost of Waiting on Agents/ })).toHaveAttribute(
      'href',
      '/blog/the-cost-of-waiting-on-agents'
    )

    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('only connects boxes that exist', () => {
    const ids = new Set(NODES.map((n) => n.id))
    EDGES.forEach(([a, b]) => {
      expect(ids.has(a)).toBe(true)
      expect(ids.has(b)).toBe(true)
    })
  })
})

describe('QuickVerdictSketch', () => {
  it('shows the rule and the three verdicts', () => {
    render(<QuickVerdictSketch />)

    expect(screen.getByRole('img', { name: 'One stream at a time: the quick verdict' })).toBeInTheDocument()
    expect(screen.getByText('Two streams in parallel')).toBeInTheDocument()
    expect(screen.getByText('1 · Switch')).toBeInTheDocument()
    expect(screen.getByText('2 · Note it')).toBeInTheDocument()
    expect(screen.getByText('3 · Drop it')).toBeInTheDocument()
  })
})
