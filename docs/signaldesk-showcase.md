# SignalDesk case study

Open `/projects/signaldesk` while running the portfolio with `npm run dev`. The extracted product repository and its runtime are separate from the portfolio.

## What the showcase covers

| Capability | Implementation and demonstration boundary |
| --- | --- |
| Organizations and workspaces | PostgreSQL organization, workspace and membership records across two fictional organizations. |
| Role-based access | Workspace roles checked by the API. |
| Feedback collection | Working CSV intake, scoped API and webhook ingestion. Connector cards use deterministic fixtures. |
| Sentiment | Local lexicon-based classification. The code also supports a configurable hosted provider. |
| Semantic grouping | Stored 128-dimensional vectors, tenant and model scoping, cosine similarity, and discovery between related unassigned records. |
| Prioritization | Evidence, reach, account value, severity and strategy weighted against effort. |
| Dashboard | Current and previous windows derived from persisted feedback, with source and date filters preserved in related views. |
| Weekly reports | Report generation and snapshots run through the worker. The showcase sample uses local synthesis and Mailpit captures SMTP delivery. |
| Billing and usage | Workspace entitlements are enforced locally with sandbox plan changes. Stripe test integration is implemented separately. |
| Background processing | PostgreSQL job records and independent Redis/RQ workers. The processing view shows results and retry state. |
| Public API and documentation | Working scoped API and webhook routes, OpenAPI and a developer guide. |

The showcase uses synthetic accounts, feedback, values and subscriptions. Provider account connections, hosted AI inference, external mail delivery, live payment processing and production capacity are outside this showcase scope.

## Publish the case study

In the portfolio host’s build environment set `SIGNALDESK_PUBLISH=true`, then rebuild and deploy so SignalDesk appears in public project routes, listings and the sitemap.
