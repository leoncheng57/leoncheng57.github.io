/**
 * Script for the pathfinder chat figure: a short, made-up pathfinding run
 * where an engineer who knows request/response web apps works out how to
 * build message steering (sending an AI agent a message while it is still
 * working, and having it pick the message up).
 *
 * `ring` is how many rings of the circle count as known once that message
 * has landed. Only AI steps that teach something move it outward.
 */

export type Speaker = 'ai' | 'you'

export interface ChatMessage {
  id: string
  from: Speaker
  text: string
  /** Known rings after this message lands. */
  ring: number
  /** Show a longer "thinking…" pause before this message (the turn gap). */
  gapBefore?: boolean
  /** The learner steers the chat instead of picking a lettered answer. */
  pivot?: boolean
}

export const CHAT_TOPIC = 'Learning: message steering'

export const CHAT_SCRIPT: ChatMessage[] = [
  {
    id: 'goal',
    from: 'ai',
    ring: 1,
    text: '🎯 Goal: sketch how a user can message an AI agent mid-task, and the agent picks it up. My guess: Strong: request/response APIs. Medium: queues, workers. New: agent loops. Right? (a) yes (b) I know more (c) less',
  },
  { id: 'a1', from: 'you', ring: 1, text: '(a)' },
  {
    id: 'step1',
    from: 'ai',
    ring: 2,
    text: 'Step 1. An agent turn is a loop: call the model → run a tool → feed the result back → repeat. Where can a new message safely enter? (a) during a model call (b) between steps of the loop',
  },
  {
    id: 'pivot1',
    from: 'you',
    ring: 2,
    pivot: true,
    text: 'Dive deeper first: what is a tool call, concretely?',
  },
  {
    id: 'side1',
    from: 'ai',
    ring: 2,
    text: '💬 Side question. A tool call is the model replying "run this" (say, read a file) instead of plain text. Your server runs it and sends the result back. So, where can a message safely enter? (a) during a model call (b) between steps',
  },
  { id: 'a2', from: 'you', ring: 2, text: '(b)' },
  {
    id: 'step2',
    from: 'ai',
    ring: 3,
    gapBefore: true,
    text: '✅ Right. Step 2. The API writes the message to a per-session queue, like any job queue you know. The loop drains it at each step boundary and adds it as a user message. What if a tool runs for 5 minutes? (a) wait (b) interrupt',
  },
  {
    id: 'pivot2',
    from: 'you',
    ring: 3,
    pivot: true,
    text: 'Break that down step by step?',
  },
  {
    id: 'side2',
    from: 'ai',
    ring: 3,
    text: "1) The API saves the message to the session's queue. 2) The loop finishes its current step. 3) It drains the queue. 4) It adds the message to the chat and calls the model again. Now: what if a tool runs for 5 minutes? (a) wait (b) interrupt",
  },
  { id: 'a3', from: 'you', ring: 3, text: '(b), sometimes' },
  {
    id: 'step3',
    from: 'ai',
    ring: 4,
    text: '✅ Step 3. So two tiers: a soft steer waits for the next boundary; a hard interrupt cancels the running tool and restarts the turn with the message. "Also run the tests" is which? (a) soft (b) hard',
  },
  { id: 'a4', from: 'you', ring: 4, text: '(a) soft' },
  {
    id: 'done',
    from: 'ai',
    ring: 5,
    text: '🎯 Done: API → queue → loop drains at step boundaries, interrupt for urgent. Next path out: ordering and delivering each message exactly once.',
  },
]

/** The too-far reply shown when the reader presses "Leap". */
export const LEAP_MESSAGE: ChatMessage = {
  id: 'leap',
  from: 'ai',
  ring: 0,
  text: "Let's start with the Raft consensus paper and prove the steering queue is linearizable.",
}

export const TOTAL_RINGS = 5
