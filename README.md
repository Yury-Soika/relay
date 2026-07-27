# Relay

A fictional, standalone operations-product concept by Plex. Relay demonstrates unified request intake, AI-assisted structuring, deterministic rules, human approval, routing, and an auditable workflow.

## Demo boundary

Relay is not a live service. Every organisation, request, suggestion, confidence value, rule, and destination is fictional seeded content. The demo uses browser state only: it calls no AI model, sends no message, updates no external system, and requires no authentication.

## Run locally

```bash
npm ci
npm run dev -- --port 3106
```

Open `http://127.0.0.1:3106`.

- `/` — public product overview
- `/demo` — interactive read-only operations scenario
- `/privacy` and `/terms` — demonstration boundaries

## Verify

```bash
npm run lint
npm run build
```

The production build is a static export in `out/`. It can be hosted on the
`relay.plex.ee` document root without consuming a Node application slot.

Before publishing, verify queue filters, request selection, approval and routing transitions, reset, live-region announcements, mobile layout, metadata, legal pages, and all seeded-demo disclosures.
