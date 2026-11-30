/**
 * Content for the fire-and-forget mind map: idea boxes on a fixed
 * 1200 x 760 canvas, grouped by colour, with labelled connections.
 */

export type ClusterId = 'core' | 'scope' | 'loop' | 'input'

export interface Cluster {
  name: string
  color: string
  /** Where the group label sits on the canvas, or null for no label. */
  label: { x: number; y: number } | null
}

export interface MapNode {
  id: string
  cluster: ClusterId
  x: number
  y: number
  title: string
  body: string
  quote?: string
  link?: { href: string; text: string }
}

export type MapEdge = [from: string, to: string, label: string]

export const CANVAS = { width: 1200, height: 760 }

export const CLUSTERS: Record<ClusterId, Cluster> = {
  core: { name: 'Thesis', color: '#10233d', label: null },
  scope: { name: 'Scoping', color: '#2f5bd3', label: { x: 70, y: 40 } },
  loop: { name: 'To-do lists & notifications', color: '#0f8a7a', label: { x: 780, y: 170 } },
  input: { name: 'Input side', color: '#a07a00', label: { x: 60, y: 405 } },
}

export const NODES: MapNode[] = [
  {
    id: 'core',
    cluster: 'core',
    x: 600,
    y: 420,
    title: 'Fire and forget: launch every task and leave',
    body: 'Every task should be easy to start and safe to walk away from. I come back only when something needs a human.',
  },
  {
    id: 'one-scope',
    cluster: 'scope',
    x: 270,
    y: 290,
    title: 'One scope, one stream: singletask with a quick verdict',
    body: 'Working memory holds a handful of things. I can run two streams of thought in parallel for a while, but it breaks down and it is tiring. The same rule applies to AI sessions, where append-only chat tangles topics and gets expensive, and to people. When a distraction arrives, I make a quick call: switch at a stopping point, note it as its own task, or drop it. Never a second stream.',
    quote: 'Always be thinking in one stream of consciousness. When something new comes in, make a quick verdict. The option should not be to start a parallel stream of thought.',
    link: { href: 'https://www.amazon.com/dp/162656261X', text: 'Singletasking, by Devora Zack' },
  },
  {
    id: 'fork',
    cluster: 'scope',
    x: 190,
    y: 120,
    title: 'Fork a session, carry its context',
    body: 'One scope per session only works if starting a session is cheap. A session should be able to spin off another one and hand over its context, so a side idea becomes its own task instead of a tangent.',
  },
  {
    id: 'split',
    cluster: 'scope',
    x: 430,
    y: 95,
    title: 'Split a grown ticket into focused sessions',
    body: 'When a ticket grows too big, I split it: one ticket and one session per topic. The original becomes a thin card that points at the others.',
  },
  {
    id: 'todo',
    cluster: 'loop',
    x: 860,
    y: 240,
    title: 'A short to-do list that updates itself',
    body: 'Each session has one Notion card, and that card is where I look instead of the chat. Markers show who can move each step: 🙋 needs me, ⏳ running on its own, 💡 an idea the agent had that I have not approved. I tried Claude Docs, artifacts and Slack for this before landing on Notion checklists.',
    link: { href: '/blog/the-ticket-is-the-interface', text: 'The Ticket Is the Interface' },
  },
  {
    id: 'slack',
    cluster: 'loop',
    x: 860,
    y: 520,
    title: 'One Slack thread per session',
    body: 'Each session keeps one Slack message up to date with its summary. Silence means it is still running; a mention means it needs me. This is what finally stopped me hovering over agents.',
    link: { href: '/blog/the-cost-of-waiting-on-agents', text: 'The Cost of Waiting on Agents' },
  },
  {
    id: 'watch',
    cluster: 'loop',
    x: 1030,
    y: 660,
    title: 'Cheap watch: zero tokens until something changes',
    body: 'After a PR opens, a small background script watches it for free. It wakes the agent only on a review comment, a failing check or a merge conflict, and the agent fixes it. Opening a PR and walking away is the most literal version of fire and forget.',
  },
  {
    id: 'ramble',
    cluster: 'input',
    x: 160,
    y: 490,
    title: "Ramble, don't prompt-engineer",
    body: 'I start sessions by rambling, out loud or in a free-write. It gives the model my full context. Polishing a prompt to save tokens is not worth the time: ramble wide, then split what comes out into scopes.',
  },
]

export const EDGES: MapEdge[] = [
  ['one-scope', 'core', 'scope small enough to leave'],
  ['todo', 'core', 'where you look instead of chat'],
  ['slack', 'core', 'how it pulls you back'],
  ['fork', 'one-scope', 'makes one scope cheap'],
  ['split', 'one-scope', 'turns one big ticket back into scopes'],
  ['one-scope', 'todo', 'one scope, one card'],
  ['split', 'todo', 'one card per ticket'],
  ['todo', 'slack', 'only 🙋 should ping you'],
  ['watch', 'slack', 'wakes you only on change'],
  ['ramble', 'one-scope', 'ramble wide, then fork by scope'],
]
