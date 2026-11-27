import type { CaseStudy, CaseStudyBlock, ProjectImage } from "./project-types";

function screenshot(name: string, alt: string, caption: string, wide = false): ProjectImage {
  return {
    src: `/images/signaldesk/${name}.webp`, alt, caption, fullSizeLink: true,
    ...(wide ? { width: 1920, height: 1080 } : { width: 1440, height: 1000 }),
  };
}

const images = {
  dashboard: screenshot("01-dashboard", "SignalDesk dashboard with feedback totals, sentiment, active themes, a period comparison chart and emerging themes.", "The dashboard links trends and date filters to the underlying feedback."),
  inbox: screenshot("02-feedback-inbox", "Feedback inbox with search, filters and a table of customer requests and their review status.", "Feedback Inbox separates source text, classification and review status."),
  detail: screenshot("03-feedback-detail", "Feedback detail drawer showing the original report, account, sentiment and analysis.", "The feedback drawer preserves customer context and the original message."),
  themes: screenshot("04-topics", "Themes list showing counts, changes over time and linked topics.", "Recurring issues link to representative records."),
  sentiment: screenshot("05-sentiment", "Sentiment Analysis compares daily tone, source breakdowns and emerging negative themes.", "Sentiment can be investigated by source, customer segment and product area."),
  priority: screenshot("06-prioritization", "Impact versus effort matrix alongside a ranked list of feature opportunities.", "The matrix and ranked list share scoring inputs."),
  report: screenshot("07-weekly-report", "Weekly intelligence report with history, date filters, recommendations and customer evidence.", "A saved report preserves its period and source evidence."),
  sources: screenshot("08-integrations", "Sources and Integrations view with connector fixtures and CSV import.", "The showcase uses connector fixtures and working CSV intake."),
  importer: screenshot("csv-import", "CSV preview shows column mappings and valid, duplicate and invalid feedback rows.", "The import preview reports row outcomes before any feedback is created.", true),
  processing: screenshot("processing", "Processing Activity shows the completed CSV import and its row counts.", "Processing Activity records job outcomes and makes failures visible.", true),
  discovery: screenshot("discovery", "Geofence boundary review, a discovered theme, with two supporting feedback records.", "Two differently worded feedback records contributed to a newly discovered theme.", true),
  billing: screenshot("09-billing", "Billing sandbox showing the active plan, usage meters and plan options.", "Sandbox plan changes update workspace entitlements."),
  docs: screenshot("10-api-documentation", "Developer guide with a feedback request example, endpoints and webhook guidance.", "The guide documents authentication, payloads, receipts and errors."),
  team: screenshot("team", "Team and Permissions shows the Formline team and their roles.", "Workspace membership controls access to team and operational actions.", true),
} satisfies Record<string, ProjectImage>;

const text = (...paragraphs: string[]): CaseStudyBlock => ({ kind: "text", paragraphs });
const subheading = (title: string): CaseStudyBlock => ({ kind: "subheading", title });
const gallery = (...items: ProjectImage[]): CaseStudyBlock => ({ kind: "gallery", images: items });

export const signalDeskCaseStudy: CaseStudy = {
  summary: "SignalDesk helps SaaS product teams trace scattered customer feedback to the original evidence, rank feature opportunities and share weekly intelligence from one workspace.",
  cover: { ...images.dashboard, caption: undefined, fullSizeLink: false },
  stack: ["Next.js", "TypeScript", "Recharts", "FastAPI", "PostgreSQL with pgvector", "Redis and RQ", "Alembic", "Docker Compose"],
  sections: {
    context: [
      text("SignalDesk is a multi-tenant customer intelligence workspace for SaaS product teams. A product manager can see which issues are rising, open the underlying requests, compare affected accounts, and carry that evidence into a prioritization decision or weekly report.",
        "The showcase uses two fictional companies, Formline and Relayforge. The seeded database contains 2,130 feedback records across those workspaces. Customer identities, account values, subscriptions and dashboard figures are synthetic."),
    ],
    problem: [
      text("Feedback arrives as support conversations, survey exports and webhook events. Different customers describe the same issue differently, and an active account can send several messages about one request. Counting every message as equal demand obscures how many accounts are affected and makes a ranking hard to defend.",
        "Teams need to preserve the original text, account and source. They also need a review path for malformed imports and a way to trace a dashboard trend back to the records behind it."),
    ],
    solution: [
      text("SignalDesk keeps raw feedback, themes, feature opportunities and review status distinct. The inbox holds the original messages. Themes group related evidence. The opportunity view combines qualifying feedback with business and implementation inputs. Reports preserve the resulting narrative and links for a selected period.",
        "The dashboard compares the current date window with the preceding period. When a user opens a source or theme from a dashboard card, the drill-down retains the selected filter context."),
    ],
    functionality: [
      subheading("Feedback and customer context"),
      text("Search and filter the inbox by source, sentiment and review status. The detail drawer brings the original message, account, analysis provenance and related topics together while preserving the current list. Customer views summarize records by account and segment."),
      gallery(images.inbox, images.detail),
      subheading("Intake and background processing"),
      text("The CSV workbench maps incoming fields, validates rows, and shows duplicate and invalid entries with reasons before confirmation. Confirmation creates a durable import job. The worker rechecks duplicates and entitlements under a workspace lock, then schedules analysis for accepted records. The public API and webhook use the same ingestion boundary."),
      gallery(images.sources, images.importer),
      gallery(images.processing),
      subheading("Sentiment and semantic grouping"),
      text("The showcase uses a local sentiment lexicon and synonym-normalized hashed vectors. pgvector compares compatible 128-dimensional embeddings using cosine similarity within the workspace. The local matcher checks shared terms when assigning a named theme. A close unassigned neighbor can establish a new theme when a suitable one is unavailable.",
        "The feedback drawer records which processor was used. Local confidence values are heuristic signals. Optional OpenAI-compatible adapters supply sentiment, embeddings and narrative generation, with deterministic fallback for unusable responses."),
      gallery(images.themes, images.sentiment),
      gallery(images.discovery),
      subheading("Prioritization"),
      text("The opportunity score combines qualifying feedback, distinct affected accounts, capped account value, negative evidence and strategic importance, then divides the weighted total by estimated effort. Direct evidence and theme-linked feature requests are deduplicated. The ranking and impact–effort matrix expose these inputs and link back to the supporting records."),
      gallery(images.priority),
      subheading("Weekly intelligence"),
      text("A report stores a snapshot of the selected period and comparison window. It brings together sentiment, emerging themes, recommended actions and linked source evidence. Redis and RQ dispatch generation and email separately, supporting both a weekly schedule and on-demand runs."),
      gallery(images.report),
      subheading("Workspace operations and developer tools"),
      text("A shared navigation shell switches between organization workspaces. Membership roles govern team administration. Billing tracks workspace usage and entitlements, with plan changes in a local sandbox. Optional Stripe test Checkout is separate. Scoped workspace keys give integrations access to the API and webhooks, and receipt and job histories make outcomes traceable."),
      gallery(images.team, images.billing),
      gallery(images.docs),
    ],
    architecture: [
      text("Next.js serves the React and TypeScript workspace. TanStack Table drives the inbox and Recharts renders trends. A same-origin Next.js rewrite forwards application calls to FastAPI, which validates payloads with Pydantic and uses SQLAlchemy for database access."),
      {
        kind: "diagram",
        image: { src: "/images/signaldesk/architecture.svg", alt: "Architecture connecting Next.js, FastAPI, PostgreSQL with pgvector, Redis and RQ, and Mailpit, with optional AI and Stripe adapters shown separately.", width: 1440, height: 920, fullSizeLink: true },
        description: "PostgreSQL stores feedback, tenant relationships, report snapshots and durable job records. Redis dispatches RQ work to a separate Python process. Alembic manages schema changes and Mailpit captures local SMTP messages.",
      },
      subheading("From receipt to evidence"),
      {
        kind: "flow",
        nodes: [
          { label: "Validate intake", detail: "Check mapped CSV rows or an authenticated API payload and associate the item with a workspace and source." },
          { label: "Persist accepted work", detail: "Check workspace limits and duplicate identity, then store feedback or a durable import job." },
          { label: "Analyze in the worker", detail: "Classify sentiment, store embeddings with model identifiers, and match or discover a theme within the workspace." },
          { label: "Read and review", detail: "Use the same persisted evidence in the inbox, theme drill-down, ranking and report snapshot." },
        ],
      },
    ],
    challenges: [
      text("A recurring complaint may fit a known product theme. A useful new signal may sit outside the existing taxonomy. SignalDesk keeps named-theme matching and same-model neighbor discovery separate so both use appropriate evidence.",
        "The presentation also preserves the distinction between mentions, distinct requesting contacts and affected accounts. The ranking includes an explicit effort input so a team can see which assumption moved an opportunity."),
    ],
    decisions: [
      text("The inbox list fetches compact records, with original messages and extended analysis loaded in the detail drawer. Dashboard and ranking aggregations stay in PostgreSQL. Reports store their selected range and generated content for later review.",
        "The CSV preview is advisory. A worker performs a second duplicate and entitlement check at write time because another import can arrive after preview. Jobs expose progress, status and retry count so operators can see where processing stopped."),
    ],
    security: [
      text("Workspaces belong to organizations. FastAPI resolves membership and role for browser requests. Tenant-qualified references protect links between feedback, themes and opportunities. Public API requests derive workspace and scope from hashed bearer-key records.",
        "Passwords use salted scrypt hashes. Browser sessions use opaque, revocable HTTP-only cookies, and cookie-authenticated mutations check the request origin. An accepted webhook replay increments the attempt count without creating another feedback item.",
        "Job state lives in PostgreSQL beyond Redis dispatch, and outbound email uses stable message IDs with at-least-once delivery."),
    ],
    validation: [
      text("A backend test run passed 22 tests against PostgreSQL and Redis. The suite covers workspace isolation, role changes, CSV validation, classification and grouping, report generation, usage limits and webhook receipts.",
        "A CSV import run accepted 10 records, flagged one duplicate and rejected one invalid row. Two different records formed the Geofence theme, and a replayed webhook recorded two delivery attempts linked to one feedback item."),
    ],
    conclusion: [
      text("SignalDesk takes product teams from unstructured customer feedback to an auditable decision. The interfaces keep the supporting evidence close, and the implementation separates data access, analysis, ranking and background delivery.",
        "SignalDesk adapts CSV header normalization rules from ReviewLens under the MIT license. The original copyright and permission notice are linked below."),
    ],
  },
  links: { credits: "/docs/signaldesk/reviewlens-mit.txt" },
};
