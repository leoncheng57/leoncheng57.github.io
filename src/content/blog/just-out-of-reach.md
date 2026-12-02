---
title: "Just Out of Reach: Learning One Nudge at a Time"
description: "Learn by growing what you already know one small ring at a time. Stay just out of reach to stay in flow, avoid the pit of despair, and let AI be the guide that knows where you are."
publishedAt: "2026-12-02"
tags:
  - code-review
  - AI
  - mental-models
---

# Just Out of Reach: Learning One Nudge at a Time

My job has a bottleneck, and it is not typing. It is reading. Most of my day is reading code someone else wrote, pull requests waiting for review, design docs, tickets, threads. Reading fast is mostly a question of how much I already know, because familiar material skims and unfamiliar material crawls. So the way to read faster is to learn faster, and I have become a bit obsessed with how to learn faster.

The best method I have found is simple: **start from what you already know, and only ever learn the next thing that is just out of reach.** One nudge at a time. I call it pathfinding, and I built an AI skill for it, which you can download at the end.

## The circle of what you know

Picture what you know as a circle. Inside is the familiar stuff: comfortable, a little boring. Right at the edge is a thin ring of things you can almost do. Outside, far away, is everything else.

Learning happens at the edge. When you study something in that thin ring, it hooks onto what you already know, it lands, and the circle grows by one ring. Then there is a new edge, and you do it again.

The figure below plays a made-up pathfinding chat: an engineer who knows ordinary web APIs working out how to build message steering, where you can send an AI agent a message while it is still working and it picks the message up. Watch the circle grow one ring each time a step lands, and notice the two purple messages where the learner steers the chat instead of picking an answer. Press **Leap** to see what happens when the next step is too far.

![A simulated pathfinder chat: each step that lands grows the circle of what you know by one ring.](component:pathfinder-chat)

## Flow, and the pit

If you try to learn something too far outside the circle, your eyes glaze over. Nothing hooks onto anything. You reread the same paragraph three times, lose interest, and quit. I think of that as **the pit of despair**: it is not that the material is bad, it is that there is no path to it from where you stand.

Stay inside the circle and you get the opposite problem: it is easy, it is boring, and you are not learning.

The sweet spot is the edge, and it is the same place you find flow: the challenge matches your skill. Too much challenge and you get anxiety; too little and you get boredom. As your skill grows, the challenge has to grow with it, or you slide out of the band.

![Flow channel: challenge rises with skill; too hard is anxiety, too easy is boredom.](component:flow-channel-sketch)

Small steps are what keep you climbing inside that band. A big leap jumps you straight up into anxiety. A string of nudges walks you up the middle.

## The skill

I turned all of this into a skill for AI coding agents like Claude Code. In short:

- **Start from what you know.** The first round asks what "done" looks like and checks a guess at what you already know (strong, medium, new).
- **One or two short questions per round.** Never a wall of questions.
- **Labelled options, no leading.** Answers are (a), (b), (c), with no hint which one the AI prefers, so you reply with a letter.
- **Or steer it.** You never have to pick a letter. "Dive deeper on that", "break it down step by step" or "wait, what is X?" turns the chat toward what you need, and it picks the path back up after.
- **One expansion at a time.** Each step hangs off something you know and ends in a short explainer, a measured fact, or a decision.
- **No stored map.** The path lives in the chat. No tickets, no documents to maintain.

[Download the pathfinder SKILL.md](/blog/pathfinder-learning/SKILL.md). Drop it into your agent's skills folder, or paste it into any AI chat as instructions. MIT licensed: use it, change it, share it.

## Keep the circle growing

The trick is not to learn more at once. It is to always know where your edge is, and to keep stepping just past it. Do that every day and the circle grows faster than you would expect, and the reading gets faster with it.
