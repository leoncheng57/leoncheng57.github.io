import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import DesignCanvas from './DesignCanvas'
import { CANVAS_ITEMS, SKILL_ZIP } from './canvasData'

describe('DesignCanvas', () => {
  it('lays out every frame with a label and offers a download', () => {
    render(<DesignCanvas ariaLabel="Example canvas" />)

    expect(screen.getByRole('region', { name: 'Example canvas' })).toBeInTheDocument()
    for (const item of CANVAS_ITEMS) {
      expect(screen.getByText(item.title)).toBeInTheDocument()
    }
    expect(screen.getAllByRole('img')).toHaveLength(CANVAS_ITEMS.filter((item) => item.kind === 'image').length)
    expect(screen.getByRole('link', { name: /Download before-and-after/ })).toHaveAttribute('href', SKILL_ZIP)
  })

  it('zooms with the toolbar and toggles full screen', async () => {
    const user = userEvent.setup()
    render(<DesignCanvas />)

    const level = screen.getByTestId('zoom-level')
    const before = parseInt(level.textContent ?? '0', 10)
    await user.click(screen.getByRole('button', { name: 'Zoom in' }))
    expect(parseInt(level.textContent ?? '0', 10)).toBeGreaterThan(before)

    await user.click(screen.getByRole('button', { name: 'Full screen' }))
    expect(screen.getByRole('button', { name: 'Exit full screen' })).toHaveAttribute('aria-pressed', 'true')
    await user.keyboard('{Escape}')
    expect(screen.getByRole('button', { name: 'Full screen' })).toBeInTheDocument()
  })

  it('jumps between rows', async () => {
    const user = userEvent.setup()
    render(<DesignCanvas />)

    const level = screen.getByTestId('zoom-level')
    await user.click(screen.getByRole('button', { name: 'All' }))
    const all = parseInt(level.textContent ?? '0', 10)
    await user.click(screen.getByRole('button', { name: '3 · Glossary' }))
    expect(parseInt(level.textContent ?? '0', 10)).toBeGreaterThan(all)
  })
})
