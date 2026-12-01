---
title: "Plan by Picture: Before/After Design Canvases for Code Changes"
description: "A free Claude skill that turns a code or tooling change plan into a Before, After, and Mechanism canvas you can read in ten seconds and comment on."
publishedAt: "2026-12-01"
tags:
  - AI
  - workflow
  - developer-tools
---

# Plan by Picture: Before/After Design Canvases for Code Changes

When I plan a change with an AI agent, the plan usually comes back as prose. Five paragraphs on how the cron job works today, five more on the queue it should become. It is all correct, and I still can't see the difference.

So I stopped asking for prose. I ask for a picture: the same screen twice, once as it works today and once after the change, side by side. Then one more board for the one new part that makes the difference.

This post explains that canvas and gives you the skill that makes it, as a download.

## TL;DR

- A plan is easier to review as **Before → After → Mechanism** boards than as paragraphs.
- Before and After use the **same layout**, so the only thing that changes is the behaviour.
- The **Mechanism** board names the one new part, with real file and function names.
- [Download the skill](/blog/before-after-design-canvases/before-and-after-code-planning-claude-design.zip) and ask Claude to "draw a design of the before and after".

## The canvas

Every example below is from the skill's built-in sample: a made-up "Acme Notes" app whose nightly digest emails move from one cron box to a job queue. All names and numbers are fake.

### Before

![Before board: one cron process loops over 40,000 users, with four numbered pain points](/blog/before-after-design-canvases/before.png "Before: a warm peach board. Numbered callouts mark what hurts today.")

The Before board is peach with an orange band, so you know which state you're looking at without reading a word. Each numbered callout is one problem.

### After

![After board: the same surfaces, now a scheduler enqueuing one job per user, with matching numbered callouts](/blog/before-after-design-canvases/after.png "After: same layout, cobalt board. Callout numbers match the Before board.")

The After board keeps the **same surfaces in the same places**. Callout 2 on Before and callout 2 on After talk about the same thing, so you can read the change one number at a time.

### Mechanism

![Mechanism board: inputs on the left, the new handle_digest_job worker in the middle, outputs on the right](/blog/before-after-design-canvases/mechanism.png "Mechanism: inputs → the one new part → outputs.")

This is where the plan becomes concrete: what goes in, the one new thing, and what comes out. On a real plan, every file and function here is checked against the code before it is drawn. The board is grey on purpose, so only the After board reads as "after".

### Decisions (optional)

![Decisions board: one card per open question, options as pills, one marked Recommended](/blog/before-after-design-canvases/decisions.png "Decisions: open questions with Claude's recommended pick.")

Open questions from the plan become cards. I comment on these directly instead of scrolling back through chat.

## Two optional rows

When a plan turns into a PR, I ask for a **deep-dive row**. It reviews one PR from wide to close: a system map, then the touched files, the call path, an outcome table, and review points.

![Deep-dive system map: services styled by how the PR touches them](/blog/before-after-design-canvases/deep-map.png "Deep-dive row: the system map shows which services the PR changes.")

![Deep-dive review points: numbered cards, each with a type pill and a pinned code link](/blog/before-after-design-canvases/deep-review.png "Review points are marked as Claude's proposals, not decisions.")

For jargon-heavy plans there is a **glossary row**. Each card has the term, a plain meaning, and what it means in this specific plan.

![Glossary row: term cards in a four-column grid](/blog/before-after-design-canvases/gloss-parts.png "Glossary: plain meaning plus what the term means here.")

## Small rules that made it work

- **One topic per row.** Each row starts with a black title card whose big title is at most 10 characters, because canvas UIs truncate frame names, especially on a phone.

  ![Row title card: a black card with a short big title and a one-line explanation](/blog/before-after-design-canvases/main.png "Title card: short enough to survive truncation.")

- **Archive, don't delete.** Design canvases have no version history, so a superseded frame gets greyed out with an `ARCHIVED` label and moved to the end of its row.
- **Options are numbered and never renumbered.** "Option 3" means the same frame next week.
- **Fake numbers are labelled fake.** Durations and counts on mock screens are illustrative, and the skill says so when it hands over the canvas.

## Get the skill

[**Download before-and-after-code-planning-claude-design.zip**](/blog/before-after-design-canvases/before-and-after-code-planning-claude-design.zip) (about 30 KB)

It contains `SKILL.md` and the full sample canvas under `templates/example-canvas/`.

- **Claude.ai:** go to Settings → Capabilities → Skills, upload the zip, and turn it on. Design canvases are a claude.ai feature, so this is where the skill is most useful.
- **Claude Code:** unzip it into `~/.claude/skills/`, so you have `~/.claude/skills/before-and-after-code-planning-claude-design/SKILL.md`.

Then describe your change, or paste a plan or PR link, and say: *"draw a Claude design of the before and after."* Ask for "a deep dive row" or "a glossary row" when you want them.

The look is neutral on purpose: Inter, peach for Before, cobalt for After, grey for everything else. If you have your own design system, tell Claude to use it; the layout rules still apply.
