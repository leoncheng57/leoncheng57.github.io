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

The figure below plays a made-up pathfinding chat: a learner who knows "hola" and "gracias" working their way to ordering a coffee in Spanish. Watch the circle grow one ring each time a step lands. Press **Leap** to see what happens when the next step is too far.

![A simulated pathfinder chat: each step that lands grows the circle of what you know by one ring.](component:pathfinder-chat)

## Flow, and the pit

If you try to learn something too far outside the circle, your eyes glaze over. Nothing hooks onto anything. You reread the same paragraph three times, lose interest, and quit. I think of that as **the pit of despair**: it is not that the material is bad, it is that there is no path to it from where you stand.

Stay inside the circle and you get the opposite problem: it is easy, it is boring, and you are not learning.

The sweet spot is the edge, and it is the same place people find flow. Mihaly Csikszentmihalyi described flow as what happens when the challenge matches your skill. Too much challenge and you get anxiety; too little and you get boredom. As your skill grows, the challenge has to grow with it, or you slide out of the band.

![Flow channel: challenge rises with skill; too hard is anxiety, too easy is boredom.](component:flow-channel-sketch)

Small steps are what keep you climbing inside that band. A big leap jumps you straight up into anxiety. A string of nudges walks you up the middle.

A few other places this "just out of reach" idea shows up:

- **Vygotsky's zone of proximal development**: the gap between what you can do alone and what you can do with a guide. That gap is the edge of the circle, and the guide matters.
- **The Goldilocks effect**: in a study by Kidd, Piantadosi and Aslin, babies were most likely to look away from sequences that were either too predictable or too surprising. Attention lives in the middle.
- **The eighty-five percent rule**: Wilson and colleagues showed that, for a class of learning algorithms, learning is fastest when you get about 85% of answers right. That is about machines, not classrooms, but the shape is familiar: mostly succeed, sometimes miss.

None of these is proof that pathfinding works. They just keep pointing at the same middle zone.

## A worked example: ordering a coffee

Here is the chat from the figure, slowed down.

1. **Start with the goal.** "Order a coffee in Madrid, in Spanish, without pointing." Not "learn Spanish". A goal small enough to know when you are done.
2. **Start from what you know.** The guide guesses: strong on "hola" and "gracias", okay on numbers, new to everything else. The learner corrects the guess if it is wrong. This is the step most courses skip, and it is the one that saves the most time.
3. **One nudge.** Add one phrase that hangs off something known: "un café, por favor". Then one quick check: how do you ask for two?
4. **The next nudge.** Put "quisiera" (I would like) in front. Check: which sounds politer?
5. **The next nudge.** Learn the reply you will hear back: "¿Para tomar aquí o para llevar?" Here, or to go?
6. **Stop at the goal.** You can order and answer the follow-up. Then, and only then, pick the next path outward.

Every step hangs off the last one. Each question has two or three labelled answers, so replying takes a letter, not an essay. Nothing is a leap.

**For engineers, this is also how I read an unfamiliar pull request.** I start from the part of the system I already know, then step out one file or one call at a time: "I know this endpoint. What does it call? What does that touch?" Reviewing stops being a wall of diff and becomes a path.

## Where AI fits

For most of history, a guide who knows exactly where you are and what your next step should be was rare. It was a great teacher, a patient mentor, a tutor. AI changes that. An assistant can ask what you know, guess the edge of your circle, and hand you the next nudge, over and over, for any topic, at any hour.

That is the part that excites me most. Nudge-by-nudge learning used to need a person. Now it needs a good prompt.

There is a catch: **the wait between turns.** Flow needs a steady rhythm, and an AI that takes a while to answer breaks it. Each pause is a small invitation to check something else, and once you leave, coming back costs more than the pause did. I have not fully solved this. Shorter steps help, because each turn is quicker to read and answer. I wrote more about this in [The Cost of Waiting on Agents](/blog/the-cost-of-waiting-on-agents).

## The skill

I turned all of this into a skill for AI coding agents like Claude Code. In short:

- **Start from what you know.** The first round asks what "done" looks like and checks a guess at what you already know (strong, medium, new).
- **One or two short questions per round.** Never a wall of questions.
- **Labelled options, no leading.** Answers are (a), (b), (c), with no hint which one the AI prefers, so you reply with a letter.
- **One expansion at a time.** Each step hangs off something you know and ends in a short explainer, a measured fact, or a decision.
- **No stored map.** The path lives in the chat. No tickets, no documents to maintain.

[Download the pathfinder SKILL.md](/blog/pathfinder-learning/SKILL.md). Drop it into your agent's skills folder, or paste it into any AI chat as instructions. MIT licensed: use it, change it, share it.

## Keep the circle growing

The trick is not to learn more at once. It is to always know where your edge is, and to keep stepping just past it. Do that every day and the circle grows faster than you would expect, and the reading gets faster with it.

## Sources

- Csikszentmihalyi, M. (1990). *Flow: The Psychology of Optimal Experience*. Harper & Row. Flow channel originally in *Beyond Boredom and Anxiety* (1975).
- Vygotsky, L. S. (1978). *Mind in Society*, Chapter 6. Harvard University Press.
- Kidd, C., Piantadosi, S. T., & Aslin, R. N. (2012). [The Goldilocks Effect: Human Infants Allocate Attention to Visual Sequences That Are Neither Too Simple Nor Too Complex](https://doi.org/10.1371/journal.pone.0036399). *PLoS ONE*, 7(5).
- Wilson, R. C., Shenhav, A., Straccia, M., & Cohen, J. D. (2019). [The Eighty Five Percent Rule for optimal learning](https://doi.org/10.1038/s41467-019-12552-4). *Nature Communications*, 10.
