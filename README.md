# Nexus — AI Customer Operations

Responsive client-side prototype for an AI-powered customer operations platform. Nexus combines a unified inbox, lead qualification, CRM contacts, pipeline management, follow-up reminders, AI configuration, and operational analytics in one dashboard.

## Included

- Operations overview and animated KPI dashboard
- Unified customer inbox with AI suggestions and human handoff
- CRM contact and lead capture flows
- Drag-and-drop sales pipeline
- Follow-up reminders
- Naya AI workspace and knowledge sources
- Customer operations analytics
- Responsive desktop and mobile layouts

## Run locally

No build step or external dependencies are required.

```bash
python -m http.server 4173
```

Then open [http://127.0.0.1:4173](http://127.0.0.1:4173).

## Project status

This is the phase-one client-side prototype. Data is currently held in memory and resets on refresh. Authentication, persistence, integrations, file storage, webhooks, and live AI responses are planned for the server-side phase.

See [FEATURE-MAP.md](FEATURE-MAP.md) for full feature coverage.
