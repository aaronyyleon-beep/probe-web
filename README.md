# Probe — community sensing for crypto teams

> The **sensory layer** for crypto projects. Probe reads your community’s pulse, filters the noise, and pings you only when it matters.

This is the **front-end MVP** for GO2MARS / Probe, built on the confirmed *v2 frontend logic*: a chat-first **built-in agent** as the primary surface (with an **external-agent** MCP/API face to follow). Sell-side positioning — for **project ops teams**, not traders.

## What's in this demo

- **Probe Agent (chat-first)** — ask the engine in natural language; every answer cites its evidence.
- **Result verification** — expand the **21-factor** breakdown behind any answer, then mark it *accurate / off* (feeds gold calibration).
- **Community Pulse** — live health index + 9-cycle sparkline (recovering from the real 05-25 crash to 19.4).
- **Alert Inbox** — filtered P0 / P1 / watch alerts, each with rule, evidence, and a suggested action.

All data is **mock**, grounded in real Backpack Discord cycle history (2026-05). No backend yet — the chat returns canned, representative answers so the product logic is clickable.

## Design

A "sensing console" aesthetic: dark instrument UI, an acid-lime *signal* accent, monospace data, and a live community-pulse waveform.

- **Type:** Familjen Grotesk (display) · Hanken Grotesk (body) · JetBrains Mono (data)
- **Stack:** Next.js 14 (App Router) · React 18 · hand-written CSS · zero runtime deps

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

## Roadmap (frontend logic v2)

- **面1 内置 agent** ← this demo
- **面2 外接 agent** — MCP server + REST API + learning station (`npx` one-line install)
- Real engine wiring (V3 pipeline → Community Sentiment Schema)
- webhook → pipe alerts into a team's existing ops channel (no bespoke bot)

---
GO2MARS · Probe · demo build
