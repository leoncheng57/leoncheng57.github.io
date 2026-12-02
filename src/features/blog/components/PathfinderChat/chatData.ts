/**
 * Script for the pathfinder chat figure: a short, made-up pathfinding run
 * where a learner goes from "hola" to ordering a coffee in Spanish.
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
  /** Show a "thinking…" pause before this message (the turn gap). */
  gapBefore?: boolean
}

export const CHAT_SCRIPT: ChatMessage[] = [
  {
    id: 'goal',
    from: 'ai',
    ring: 1,
    text: '🎯 Goal: order a coffee in Madrid, in Spanish, without pointing. My guess at where you are: Strong: hola, gracias. Medium: numbers. New: everything else. Right? (a) yes (b) I know more (c) less',
  },
  { id: 'a1', from: 'you', ring: 1, text: '(a)' },
  {
    id: 'step1',
    from: 'ai',
    ring: 2,
    text: 'Step 1. You know "gracias". Add one phrase: "un café, por favor" (a coffee, please). How would you ask for two? (a) dos cafés (b) café dos',
  },
  { id: 'a2', from: 'you', ring: 2, text: '(a)' },
  {
    id: 'step2',
    from: 'ai',
    ring: 3,
    gapBefore: true,
    text: '✅ Right. Step 2. Put "quisiera" (I would like) in front: "Quisiera dos cafés, por favor." Which sounds politer? (a) Quiero un café (b) Quisiera un café',
  },
  { id: 'a3', from: 'you', ring: 3, text: '(b)' },
  {
    id: 'step3',
    from: 'ai',
    ring: 4,
    text: '✅ Step 3. They will ask back: "¿Para tomar aquí o para llevar?" (for here or to go?). Answer with the last two words you need. (a) para llevar (b) para aquí',
  },
  { id: 'a4', from: 'you', ring: 4, text: '(a) para llevar' },
  {
    id: 'done',
    from: 'ai',
    ring: 5,
    text: '🎯 Done: you can order and answer the follow-up. Next path out from here: small talk at the counter.',
  },
]

/** The too-far reply shown when the reader presses "Leap". */
export const LEAP_MESSAGE: ChatMessage = {
  id: 'leap',
  from: 'ai',
  ring: 0,
  text: "Let's read today's newspaper editorial on inflation policy, in Spanish, then discuss it.",
}

export const TOTAL_RINGS = 5
