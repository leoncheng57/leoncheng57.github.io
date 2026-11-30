---
title: "Fire and Forget: Launch Every Task and Leave"
description: "One scope per session, a to-do list that updates itself, and signals that only pull me back when a human is needed."
publishedAt: "2026-11-30"
draft: true
tags:
  - workflow
  - AI
  - agents
---

# Fire and Forget: Launch Every Task and Leave

AI agents made it easy to have five things going at once, and I took that as a reason to keep five things going in my head too. Working memory holds a handful of items. I can run two streams of thought in parallel, maybe two and a half, but it breaks down fast, and by the end of the day I am tired with little to show for it. So I have switched to fire and forget. Every task gets one scope, its own session, and a short to-do list that keeps itself up to date. I start it and walk away, and it only pulls me back when it needs a human. When a new idea shows up mid-task, I don't open a second stream. I make a quick call: find a stopping point and switch, write it down as its own task for later, or drop it. It is more productive, and much less tiring, than juggling parallel projects in my head.

## How to read this

This post is a map, not a straight line. The ideas lean on each other, so there is no single right order.

- **Boxes are ideas.** Tap one to read it. Colours group related ideas; the legend is in the map's corner.
- **Lines are connections.** Tap a box to see the ideas it links to.
- **Move around** by dragging, pinching, or using + and −. You can drag boxes too; Reset puts them back.
- **The sketch below the map** is the core rule in one picture.
- **Prefer to read straight through?** Every box is written out under the map, in order.

![Fire-and-forget mind map: one scope per session, a to-do list that updates itself, and notifications that only pull you back when a human is needed.](component:fire-and-forget-map)

## The ideas, one by one

The same ideas as the map, in reading order, for anyone who prefers a straight read.

### Fire and forget: launch every task and leave

Every task should be easy to start and safe to walk away from. I come back only when something needs a human.

### One scope, one stream: singletask with a quick verdict

Working memory holds a handful of things. I can run two streams of thought in parallel for a while, but it breaks down and it is tiring. The same rule applies to AI sessions, where append-only chat tangles topics and gets expensive, and to people. When a distraction arrives, I make a quick call: switch at a stopping point, note it as its own task, or drop it. Never a second stream.

> Always be thinking in one stream of consciousness. When something new comes in, make a quick verdict. The option should not be to start a parallel stream of thought.

Related: [Singletasking, by Devora Zack](https://www.amazon.com/dp/162656261X)

### Fork a session, carry its context

One scope per session only works if starting a session is cheap. A session should be able to spin off another one and hand over its context, so a side idea becomes its own task instead of a tangent.

### Split a grown ticket into focused sessions

When a ticket grows too big, I split it: one ticket and one session per topic. The original becomes a thin card that points at the others.

### Ramble, don't prompt-engineer

I start sessions by rambling, out loud or in a free-write. It gives the model my full context. Polishing a prompt to save tokens is not worth the time: ramble wide, then split what comes out into scopes.

### A short to-do list that updates itself

Each session has one Notion card, and that card is where I look instead of the chat. Markers show who can move each step: 🙋 needs me, ⏳ running on its own, 💡 an idea the agent had that I have not approved. I tried Claude Docs, artifacts and Slack for this before landing on Notion checklists.

Related: [The Ticket Is the Interface](/blog/the-ticket-is-the-interface)

### One Slack thread per session

Each session keeps one Slack message up to date with its summary. Silence means it is still running; a mention means it needs me. This is what finally stopped me hovering over agents.

Related: [The Cost of Waiting on Agents](/blog/the-cost-of-waiting-on-agents)

### Cheap watch: zero tokens until something changes

After a PR opens, a small background script watches it for free. It wakes the agent only on a review comment, a failing check or a merge conflict, and the agent fixes it. Opening a PR and walking away is the most literal version of fire and forget.

## The quick verdict

When a distraction arrives, I don't start a second stream of thought. I pick one of three options and keep going.

![One stream at a time: never two streams in parallel; when a distraction arrives, switch at a stopping point, note it for later, or drop it.](component:quick-verdict-sketch)

## Related posts

- [The Ticket Is the Interface](/blog/the-ticket-is-the-interface): the ticket as shared state for one task. This post is the multi-session version.
- [The Cost of Waiting on Agents](/blog/the-cost-of-waiting-on-agents): why waiting on agents turns into context switching, and what helped.
