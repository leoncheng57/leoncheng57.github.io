import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import PathfinderChat, { FlowChannelSketch } from '.'
import { CHAT_SCRIPT, TOTAL_RINGS } from './chatData'

describe('PathfinderChat', () => {
  it('starts empty and paused before it scrolls into view', () => {
    render(<PathfinderChat />)

    expect(
      screen.getByRole('region', {
        name: 'A simulated pathfinder chat growing a circle of what you know',
      }),
    ).toBeInTheDocument()
    expect(screen.getByText('Press play to start the chat.')).toBeInTheDocument()
    expect(
      screen.getByRole('img', {
        name: `What you know: 0 of ${TOTAL_RINGS} rings`,
      }),
    ).toBeInTheDocument()
  })

  it('steps forward and back one message at a time, growing the circle', async () => {
    const user = userEvent.setup()
    render(<PathfinderChat />)

    await user.click(screen.getByRole('button', { name: 'Next ▶' }))
    expect(screen.getByText(/Goal: order a coffee in Madrid/)).toBeInTheDocument()
    expect(
      screen.getByRole('img', {
        name: `What you know: 1 of ${TOTAL_RINGS} rings`,
      }),
    ).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Next ▶' }))
    await user.click(screen.getByRole('button', { name: 'Next ▶' }))
    expect(screen.getByText(/un café, por favor/)).toBeInTheDocument()
    expect(
      screen.getByRole('img', {
        name: `What you know: 2 of ${TOTAL_RINGS} rings`,
      }),
    ).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: '◀ Back' }))
    expect(screen.queryByText(/un café, por favor/)).not.toBeInTheDocument()
  })

  it('leaps into the pit with a too-far reply', async () => {
    const user = userEvent.setup()
    render(<PathfinderChat />)

    await user.click(screen.getByRole('button', { name: 'Leap ⤴' }))
    expect(screen.getByText(/newspaper editorial on inflation policy/)).toBeInTheDocument()
    expect(screen.getByText(/Too far: the reply lands in the pit/)).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /a leap into the pit/ })).toBeInTheDocument()
  })

  it('ends on the done message after stepping through the script', async () => {
    const user = userEvent.setup()
    render(<PathfinderChat />)

    for (let index = 0; index < CHAT_SCRIPT.length; index += 1) {
      await user.click(screen.getByRole('button', { name: 'Next ▶' }))
    }
    expect(screen.getByText(/you can order and answer the follow-up/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '↻ Replay' })).toBeInTheDocument()
  })
})

describe('FlowChannelSketch', () => {
  it('labels the three zones', () => {
    render(<FlowChannelSketch />)

    expect(screen.getByText('anxiety: the pit')).toBeInTheDocument()
    expect(screen.getByText('flow: just out of reach')).toBeInTheDocument()
    expect(screen.getByText('boredom')).toBeInTheDocument()
  })
})
