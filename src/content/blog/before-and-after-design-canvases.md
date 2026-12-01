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

When I plan a change with an AI agent, the plan usually comes back as prose. It is all correct, and I still can't see the difference. So I ask for a picture instead: the same screens before and after, side by side, plus the one new part that makes the difference.

This post is that picture. Drag around the canvas below, zoom into any frame, or hit ⤢ for full screen. The rows are the skill's own example: a made-up "Acme Notes" app whose nightly digest emails move from one cron box to a job queue. All names and numbers are fake.

![Before/after design canvas: intro row, plan row, deep-dive row and glossary row](component:before-after-design-canvas)

## Get the skill

[Download before-and-after-code-planning-claude-design.zip](/blog/before-after-design-canvases/before-and-after-code-planning-claude-design.zip) (about 30 KB). It has `SKILL.md` and the example canvas above under `templates/example-canvas/`.

- **Claude.ai:** go to Settings → Capabilities → Skills, upload the zip, and turn it on.
- **Claude Code:** unzip it into `~/.claude/skills/`.

Then describe your change, or paste a plan or PR link, and say: *"draw a Claude design of the before and after."*
