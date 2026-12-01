/**
 * Layout of the before/after example canvas, copied from the skill's
 * templates/example-canvas/canvas.json (rows shifted down one slot to make
 * room for the intro row). World units are CSS pixels at 100% zoom.
 */

export const SKILL_ZIP =
  '/blog/before-after-design-canvases/before-and-after-code-planning-claude-design.zip'

const FRAME_DIR = '/blog/before-after-design-canvases/frames'

export interface Rect {
  x: number
  y: number
  w: number
  h: number
}

export type CanvasItem = Rect & {
  id: string
  title: string
} & ({ kind: 'image'; src: string; alt: string } | { kind: 'note'; note: NoteId })

export type NoteId = 'intro' | 'howToRead' | 'getSkill' | 'planNote' | 'deepNote' | 'glossNote'

export interface CanvasRow {
  id: string
  label: string
  rect: Rect
}

const ROW_H = 900
const ROW_STEP = 1020

function rowY(row: number): number {
  return row * ROW_STEP
}

function frame(id: string, row: number, x: number, w: number, title: string, alt: string): CanvasItem {
  return { kind: 'image', id, title, alt, src: `${FRAME_DIR}/${id}.png`, x, y: rowY(row), w, h: ROW_H }
}

function note(note: NoteId, row: number, x: number, w: number, title: string): CanvasItem {
  return { kind: 'note', id: note, note, title, x, y: rowY(row), w, h: ROW_H }
}

export const CANVAS_ITEMS: CanvasItem[] = [
  note('intro', 0, 0, 720, 'Start · Row title'),
  note('howToRead', 0, 800, 1440, 'Start · How to read this canvas'),
  note('getSkill', 0, 2320, 1440, 'Start · Get the skill'),

  frame('Main', 1, 0, 720, 'Example · Row title', 'Row 1 title card: the nightly digest moving from a cron box to a job queue'),
  frame('Before', 1, 800, 1440, 'Example · Before', 'Before board: one cron process loops over 40,000 users, with four numbered pain points'),
  frame('After', 1, 2320, 1440, 'Example · After', 'After board: the same surfaces, now a scheduler enqueuing one job per user, with matching callouts'),
  frame('Mechanism', 1, 3840, 1440, 'Example · Mechanism', 'Mechanism board: inputs, the new handle_digest_job worker, and its outputs'),
  frame('Decisions', 1, 5360, 1440, 'Example · Decisions', 'Decisions board: open questions with options and a recommended pick'),
  note('planNote', 1, 6880, 960, 'Example · Note'),

  frame('TitleDeep', 2, 0, 720, 'Deep · Row title', 'Row 2 title card for the deep-dive row'),
  frame('DeepMap', 2, 800, 1440, 'Deep · System map', 'System map: services styled by how the PR touches them'),
  frame('DeepFiles', 2, 2320, 1440, 'Deep · Files', 'Files: one card per touched file with pinned links'),
  frame('DeepPath', 2, 3840, 1440, 'Deep · Call path', 'Call path: numbered steps across columns'),
  frame('DeepMatrix', 2, 5360, 1440, 'Deep · Retry matrix', 'Outcome table: allowed, rejected and never-checked cells'),
  frame('DeepReview', 2, 6880, 1440, 'Deep · Review points', 'Review points: numbered cards with type pills'),
  note('deepNote', 2, 8400, 960, 'Deep · Note'),

  frame('TitleGloss', 3, 0, 720, 'Glossary · Row title', 'Row 3 title card for the glossary row'),
  frame('GlossParts', 3, 800, 1440, 'Glossary · Parts', 'Glossary cards: term, plain meaning, and what it is here'),
  frame('GlossRun', 3, 2320, 1440, 'Glossary · Running a job', 'Glossary cards about running a job'),
  frame('GlossNames', 3, 3840, 1440, 'Glossary · Names', 'Glossary cards about names and tools'),
  note('glossNote', 3, 5360, 960, 'Glossary · Note'),
]

function rowRect(row: number): Rect {
  const items = CANVAS_ITEMS.filter((item) => item.y === rowY(row))
  const right = Math.max(...items.map((item) => item.x + item.w))
  return { x: 0, y: rowY(row), w: right, h: ROW_H }
}

export const CANVAS_ROWS: CanvasRow[] = [
  { id: 'start', label: 'Start', rect: rowRect(0) },
  { id: 'plan', label: '1 · Plan', rect: rowRect(1) },
  { id: 'deep', label: '2 · Deep dive', rect: rowRect(2) },
  { id: 'gloss', label: '3 · Glossary', rect: rowRect(3) },
]

export const CANVAS_BOUNDS: Rect = {
  x: 0,
  y: 0,
  w: Math.max(...CANVAS_ITEMS.map((item) => item.x + item.w)),
  h: Math.max(...CANVAS_ITEMS.map((item) => item.y + item.h)),
}
