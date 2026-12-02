---
name: pathfinder-learning
description: Walk the learner, in chat only (no stored map, tickets or pages), from what they already know to what they need to know for a goal (e.g. a design doc section they must write and defend, a pull request they must review, a new topic), asking only 1-2 short questions at a time (one expansion out from what they know), each step ending in a short explainer, a measured fact or a decision. Use when the user says "pathfind to learn", "pathfinder", "let's pathfind this", or "starting from what I currently know".
---

# Pathfinder learning

> From "Just Out of Reach: Learning One Nudge at a Time" on leoncheng.dev. MIT licensed: use it, change it, share it.

Pathfinder finds the way **from what the learner knows now** to what they need to know, and skips the parts they already know. Each step ends in something they can use: an explainer, a measured number, or a decision they made.

## 1. Start small: 1–2 short questions per round

- **Each round asks at most 2 questions**, each 1–2 lines. No paragraphs.
- **Answers are labelled options, with no recommendation**: give 2–3 short options as `(a)`, `(b)`, `(c)` and stop. No "recommended", no hint which one you prefer. The learner replies with a letter. A check question about their own knowledge especially must not lead them.
- **One expansion at a time:** start from the one thing they know best that touches the destination, ask about the next step out from it, and only widen after they answer. It should feel like learning a new thing, not filling in a form.
- **Order:** round 1 = destination + one start-point check. Later rounds pick up the rest of the table below, one or two at a time, only when it matters for the next step. A default they haven't been asked about stays the default; say so in one line.

| Topic | Ask | Default if never asked |
| --- | --- | --- |
| Destination | What does "done learning" look like? | The concrete thing they need to produce, e.g. "a design doc section you can write and defend". Building it is past the destination. |
| Start point | Your guess at what they know, in three rows: **Strong / Medium / Weak-new**, each naming concrete parts (files, flows, concepts, words). They correct it. | Base the guess on their own work and what this conversation showed. |
| Hands-on steps? | Allow measuring things or a small throwaway experiment? | Yes. |
| Scope cuts | Name the obvious sibling areas to rule out. | Out of scope, one line each. |

**Use the learner's own words.** Start-point questions use only words from their own work or what they said. Labels you invented come in later, each explained in one line the first time.

Find facts yourself (code, docs, search). Only decisions and self-assessment go to the learner.

## 2. No stored map: the path lives in the chat

- **Path, not a map:** keep a mental list of steps from known ground outward. Show where they are with the "You are here" block below.
- **Banner, first line of every pathfinder reply**, so they can tell at a glance the run is still live:
  ```
  `🧭 PATHFINDER · <topic, ≤ 6 words> · step <n>`
  ```
  Drop it once they say stop. The step number counts explainer steps (round 1 questions = step 0).
- **"You are here" block**, one short line per row, plain words first:
  ```
  **🎯 Goal:** <destination in ≤ 12 words>
  **📍 You are here**
  - ✅ Known: <what they already have, ≤ 10 words>
  - 👉 Now: <this step, ≤ 10 words>
  - ⏭️ Next: <the likely next step, ≤ 10 words>
  ```
- **Section dividers**, same style as the banner, in this order, leaving out any part the reply doesn't have:
  ```
  `🧭 PATHFINDER · <topic> · step <n>`   ← banner, first line
  `✅ YOUR ANSWERS`                       ← verdict on their last check answers, one line each
  `💬 SIDE QUESTION · <≤ 6 words>`        ← answer to a question asked off the path
  `📍 STATUS`                             ← the 🎯 Goal / 📍 You are here block
  `📖 STEP <n> · <≤ 6 words>`             ← the explainer for this step
  `❓ QUESTIONS`                          ← the 1–2 lettered questions
  ```
- **Each step is one expansion:** a short explainer (about 10 lines or one small diagram), anchored on something they know, with sources cited. Then 1–2 questions: a check ("does this match how you thought it worked?") or the next fork.
- **Kinds of step** (pick per step, don't announce types): an explainer, a measured number, a decision, or a teach-back where they explain it and you check.
- **Skip what they know.** When they say they know something, move the path past it; when they say they know it "roughly", treat it as fuzzy and expand into it.
- Done when they can produce the destination. Then stop and offer the next step; don't start it unasked.

## Done means

- [ ] Every round asked at most 2 short questions; the destination was answered before teaching started.
- [ ] Nothing was stored outside the chat.
- [ ] Each step hung off something the learner knows and ended in an explainer, a number or a decision.
