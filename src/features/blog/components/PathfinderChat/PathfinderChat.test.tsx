import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import PathfinderChat, { FlowChannelSketch } from '.'
import { CHAT_SCRIPT, TOTAL_RINGS } from './chatData'

describe('PathfinderChat', () => {
  it('shows the first message and one ring before it plays', () => {
    render(<PathfinderChat />)

    expect(
      screen.getByRole('region', {
        name: 'A simulated pathfinder chat growing a circle of what you know',
      }),
    ).toBeInTheDocument()
    expect(screen.getByText(/Goal: sketch how a user can message an AI agent/)).toBeInTheDocument()
    expect(
      screen.getByRole('img', { name: `What you know: 1 of ${TOTAL_RINGS} rings` }),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Back' })).toBeDisabled()
  })

  it('steps forward and back one message at a time, growing the circle', async () => {
    const user = userEvent.setup()
    render(<PathfinderChat />)

    await user.click(screen.getByRole('button', { name: 'Next' }))
    await user.click(screen.getByRole('button', { name: 'Next' }))
    expect(screen.getByText(/An agent turn is a loop/)).toBeInTheDocument()
    expect(
      screen.getByRole('img', { name: `What you know: 2 of ${TOTAL_RINGS} rings` }),
    ).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Back' }))
    expect(screen.queryByText(/An agent turn is a loop/)).not.toBeInTheDocument()
  })

  it('tags the learner pivots that steer instead of picking a letter', async () => {
    const user = userEvent.setup()
    render(<PathfinderChat />)

    for (let index = 0; index < 3; index += 1) {
      await user.click(screen.getByRole('button', { name: 'Next' }))
    }
    expect(screen.getByText(/Dive deeper first/)).toBeInTheDocument()
    expect(screen.getByText('↪ pivot')).toBeInTheDocument()
  })

  it('leaps into the pit with a too-far reply', async () => {
    const user = userEvent.setup()
    render(<PathfinderChat />)

    await user.click(screen.getByRole('button', { name: 'Leap ⤴' }))
    expect(screen.getByText(/Raft consensus paper/)).toBeInTheDocument()
    expect(screen.getByText(/Too far: it lands in the pit/)).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /a leap into the pit/ })).toBeInTheDocument()
  })

  it('ends on the done message with a replay button', async () => {
    const user = userEvent.setup()
    render(<PathfinderChat />)

    for (let index = 1; index < CHAT_SCRIPT.length; index += 1) {
      await user.click(screen.getByRole('button', { name: 'Next' }))
    }
    expect(screen.getByText(/delivering each message exactly once/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Replay' })).toBeInTheDocument()
    expect(screen.getByLabelText(`Step 5 of 5`)).toBeInTheDocument()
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
