import type { ReactElement } from 'react'
import { publicAssetUrl } from '../../../../utils/publicAssetUrl'
import { SKILL_ZIP } from './canvasData'
import type { NoteId } from './canvasData'
import styles from './DesignCanvas.module.css'

/** The article's prose, laid out as frames on the canvas. */
export default function CanvasNote({ note }: { note: NoteId }): ReactElement {
  switch (note) {
    case 'intro':
      return (
        <div className={styles.titleCard}>
          <p className={styles.rowTag}>ROW 0</p>
          <p className={styles.bigTitle}>Start</p>
          <p className={styles.titleName}>Plan by picture, not prose</p>
          <p className={styles.titleBody}>
            A Claude skill that turns a code change plan into a canvas: the same screens before and after,
            plus the one new part that makes the difference.
          </p>
          <p className={styles.titleFoot}>Rows below are the skill&apos;s own example. Fake app, fake data.</p>
        </div>
      )
    case 'howToRead':
      return (
        <div className={styles.note}>
          <p className={styles.noteBand}>HOW TO READ THIS CANVAS</p>
          <div className={styles.noteBody}>
            <p className={styles.lead}>
              When I plan a change with an agent, the plan comes back as paragraphs. It&apos;s correct, and I still
              can&apos;t see the difference. So I ask for a picture instead.
            </p>
            <ul>
              <li><b>One topic per row.</b> Each row opens with a black title card, then its frames left to right.</li>
              <li><b>Before → After → Mechanism → Decisions.</b> Same layout on Before and After, so only the behaviour changes. Callout numbers match.</li>
              <li><b>Optional rows:</b> a deep dive into one PR (row 2) and a glossary (row 3).</li>
            </ul>
            <p className={styles.hint}>
              Drag to pan. Pinch, or Ctrl/⌘ + scroll, to zoom. Double-click a frame to zoom to it. Use the row buttons
              to jump, and ⤢ for full screen.
            </p>
          </div>
        </div>
      )
    case 'getSkill':
      return (
        <div className={styles.note}>
          <p className={styles.noteBand}>GET THE SKILL</p>
          <div className={styles.noteBody}>
            <a className={styles.download} href={publicAssetUrl(SKILL_ZIP)} download>
              Download before-and-after-code-planning-claude-design.zip
            </a>
            <p>About 30 KB: <code>SKILL.md</code> plus this example canvas under <code>templates/example-canvas/</code>. MIT licensed.</p>
            <ul>
              <li><b>Claude.ai:</b> Settings → Capabilities → Skills, upload the zip, turn it on. Design canvases live here.</li>
              <li><b>Claude Code:</b> unzip into <code>~/.claude/skills/</code>.</li>
            </ul>
            <p>
              Then describe your change, or paste a plan or PR link, and say: <i>&ldquo;draw a Claude design of the
              before and after.&rdquo;</i> Ask for &ldquo;a deep dive row&rdquo; or &ldquo;a glossary row&rdquo; when
              you want them.
            </p>
            <p className={styles.hint}>
              The look is neutral on purpose: Inter, peach for Before, cobalt for After, grey for the rest. Got a
              design system? Tell Claude to use it; the layout rules still apply.
            </p>
          </div>
        </div>
      )
    case 'planNote':
      return (
        <div className={styles.note}>
          <p className={styles.noteBand}>NOTE · ROW 1</p>
          <div className={styles.noteBody}>
            <ul>
              <li><b>Before</b> is peach with an orange band, so you know the state without reading a word. Each numbered callout is one problem.</li>
              <li><b>After</b> keeps the same surfaces in the same places. Read the change one number at a time.</li>
              <li><b>Mechanism</b> is grey on purpose: inputs → the one new part → outputs, with real names checked against the code.</li>
              <li><b>Decisions</b> turns open questions into cards I can comment on, instead of scrolling back through chat.</li>
            </ul>
          </div>
        </div>
      )
    case 'deepNote':
      return (
        <div className={styles.note}>
          <p className={styles.noteBand}>NOTE · ROW 2</p>
          <div className={styles.noteBody}>
            <p>When a plan turns into a PR, I ask for a deep-dive row. It goes from wide to close:</p>
            <ul>
              <li>System map → Files → Call path → outcome table → Review points.</li>
              <li>Every file and function is pinned to the PR&apos;s head commit.</li>
              <li>Review points are labelled as Claude&apos;s proposals, not decisions.</li>
            </ul>
          </div>
        </div>
      )
    case 'glossNote':
      return (
        <div className={styles.note}>
          <p className={styles.noteBand}>NOTE · ROW 3</p>
          <div className={styles.noteBody}>
            <p>For jargon-heavy plans there&apos;s a glossary row.</p>
            <ul>
              <li>Each card: the term, a plain meaning, and what it means in this plan.</li>
              <li>A term the source never defines gets flagged, not guessed.</li>
              <li>Superseded frames are greyed out and labelled <code>ARCHIVED</code>, never deleted: canvases have no version history.</li>
            </ul>
          </div>
        </div>
      )
  }
}
