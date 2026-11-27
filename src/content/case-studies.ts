import "server-only";

import type { CaseStudy, CaseStudyBlock } from "./project-types";

const text = (...paragraphs: string[]): CaseStudyBlock => ({ kind: "text", paragraphs });
const list = (...items: string[]): CaseStudyBlock => ({ kind: "list", items });
const flow = (...nodes: [label: string, detail: string][]): CaseStudyBlock => ({
  kind: "flow",
  nodes: nodes.map(([label, detail]) => ({ label, detail })),
});

export const supportBridgeCaseStudy: CaseStudy = {
  summary: "A unified support workspace that connects customer context across existing tools and gives agents reviewable AI-assisted replies.",
  cover: {
    src: "/images/supportbridge/01-overview.webp",
    alt: "SupportBridge team inbox with ticket queue, conversation and suggested reply, and linked customer records.",
    width: 1440,
    height: 900,
    caption: "SupportBridge unified inbox and customer context",
  },
  sections: {
    context: [text("SupportBridge was built for a customer support team working across separate ticketing, billing and knowledge-base tools. Bringing those sources into one workspace gave agents full account context while keeping them in control of every reply.")],
    problem: [text("Agents were losing time switching between tools to verify an account, find accurate policy guidance and update a ticket. Unreliable synchronization also left support records behind what had actually happened in billing or account management.")],
    objectives: [list("Bring ticket history and customer data into a single view.", "Retrieve approved knowledge and draft a reply with source context.", "Keep integration failures visible and recoverable without duplicate updates.")],
    solution: [text("Each external system connects through a scoped adapter. The backend normalizes the records an agent needs, runs retrieval against permitted documentation and proposes a reply for review. Updates are published to the source system only after an agent confirms them.")],
    functionality: [list("Third-party API integrations, OAuth authentication and webhook ingestion.", "Customer data synchronization and a unified support interface.", "AI assistant integration with retrieval from approved knowledge sources.", "Integration health signals, retry handling and reconciliation for missed events.")],
    architecture: [flow(["System adapters", "Exchange scoped OAuth tokens and verify incoming events."], ["Normalized workspace", "Map ticket and customer IDs to a consistent record."], ["Knowledge retrieval", "Filter and rank approved content for the active ticket."], ["Agent review", "Confirm edits and send the final action to the source system."])],
    challenges: [text("Different providers send events out of order and expose different customer identifiers. Maintaining external IDs and per-provider sync checkpoints allowed records to be reconciled cleanly after missed or duplicate events.")],
    security: [list("Verify webhook signatures and apply minimal OAuth scopes.", "Enforce access rules before retrieving customer or document context.", "Keep AI output as a draft and log agent-approved actions.")],
    decisions: [text("Used a compact shared ticket model while keeping provider-specific details inside adapters. Rolled out read-only context synchronization first, then enabled write-back once event handling and approvals were verified.")],
    validation: [list("Tested revoked OAuth access, repeated webhooks and delayed events.", "Checked answer drafts against approved sources and verified fallback behavior when retrieval returned no match.")],
    results: [list("Unified ticket history, billing status and account context in one agent workspace.", "Source-grounded AI draft replies with explicit agent review before sending.", "Visible webhook health and automatic reconciliation for missed or out-of-order events.")],
  },
  stack: ["TypeScript", "Next.js", "Node.js", "PostgreSQL", "OpenAI API"],
};

export const projectPhoenixCaseStudy: CaseStudy = {
  summary: "An application rescue for a substantial AI-built codebase, focused on securing access, stabilizing core workflows and making it safe to release and maintain.",
  cover: {
    src: "/images/project-phoenix/cover.webp",
    alt: "Project Phoenix release console showing access findings, regression checks and deployment readiness.",
    width: 1536,
    height: 1024,
    caption: "Project Phoenix release readiness console",
  },
  sections: {
    context: [text("Project Phoenix brought an existing AI-generated production application under disciplined engineering controls. The engagement audited the codebase, resolved urgent security and reliability risks, and established repeatable release checks.")],
    problem: [text("The existing prototype concealed duplicated auth checks, inconsistent data access and slow queries. Failures were hard to reproduce and deployments depended on undocumented manual steps, leaving the team with little confidence that releases were safe.")],
    objectives: [list("Audit the application and prioritize findings by exposure and business impact.", "Verify account access, make releases repeatable and establish a regression baseline.", "Leave the codebase and operational notes in a form the team can maintain.")],
    solution: [text("Delivered fixes in small remediation batches. Critical routes and records were protected first, then query and request behavior were measured before changing the schema or refactoring shared logic. Each change shipped with an acceptance check and a clear deployment or rollback step.")],
    functionality: [list("Application auditing and security remediation with prioritized findings.", "Authentication and authorization checks at route and data boundaries.", "Database and performance optimization driven by query plans and baseline timings.", "Codebase refactoring, automated regression tests and repeatable deployment infrastructure.")],
    architecture: [flow(["Application routes", "Centralize identity, session and permission checks."], ["Domain services", "Move repeated decisions into testable application functions."], ["Data access", "Apply scoped queries, constraints and reviewed migrations."], ["Release gates", "Run regression checks and verify staging before deploy."])],
    challenges: [text("A full rewrite would have stalled the business for months. Instead, risky modules were isolated behind existing contracts first and repaired incrementally with regression tests preserving expected behavior.")],
    security: [list("Verified access boundaries for record owners, other users and unauthenticated requests.", "Moved secrets outside the repository and applied scoped deployment credentials.", "Documented rollback steps for schema migrations and application releases.")],
    decisions: [text("Started with a reproducible staging environment and a prioritized audit. Established automated tests for login, permissions and core update flows before refactoring shared code.")],
    validation: [list("Exercised permission boundaries and negative cases across protected routes.", "Reviewed query plans and deployment smoke checks against representative data.")],
    results: [list("Resolved high-severity access and data-exposure findings without a full rebuild.", "Centralized route and data-layer authorization with automated regression coverage.", "Delivered a repeatable staging and deployment workflow with documented handover notes.")],
  },
  stack: ["TypeScript", "Next.js", "PostgreSQL", "Docker"],
};

export const flowLedgerCaseStudy: CaseStudy = {
  summary: "An accounts payable automation system built to extract invoice fields, match purchase orders and send reviewed records into accounting.",
  cover: {
    src: "/images/flowledger/cover.webp",
    alt: "FlowLedger invoice table and review pane showing extracted fields, purchase-order matching and approval status.",
    width: 1536,
    height: 1024,
    caption: "FlowLedger invoice review workspace",
  },
  sections: {
    context: [text("FlowLedger was built to automate accounts payable from invoice intake through accounting export. It gives finance reviewers a structured queue where extracted values, source documents and purchase-order matches can be inspected together.")],
    problem: [text("Invoices arrived in inconsistent formats across vendors. Manual data entry and reconciliation slowed down approvals, and the history of corrections was scattered across email threads and spreadsheets.")],
    objectives: [list("Extract vendor, amount, dates and line items from source documents.", "Flag mismatches against purchase orders and route exceptions to a reviewer.", "Preserve approval decisions and export accepted records to accounting once.")],
    solution: [text("Separated extraction from validation. Document intelligence proposes structured fields, deterministic rules compare totals and purchase-order records, and unclear matches route to a review queue. Accounting exports run only after explicit approval.")],
    functionality: [list("Document intelligence and structured AI-powered invoice extraction.", "Workflow automation for matching, exception routing and approval.", "Human-in-the-loop review with side-by-side source document evidence.", "Accounting integration, monitoring and failure recovery through a retry queue.")],
    architecture: [flow(["Intake", "Store the original invoice and assign a document fingerprint."], ["Extraction", "Parse fields into a validated invoice schema."], ["Matching", "Compare approved tolerances against purchase-order records."], ["Approval and export", "Record human decisions and send approved invoices to accounting."])],
    challenges: [text("Tax, currency, partial shipments and varying vendor layouts make a single matching rule fragile. Preserving the original document alongside field-level confidence and tolerance rules kept edge cases transparent to reviewers.")],
    security: [list("Restricted invoice access and approval actions by role.", "Kept processing and exports idempotent using document and approval identifiers.", "Retained a full audit trail for field edits, approvals and accounting acknowledgements.")],
    decisions: [text("Modeled explicit processing states around a strict invoice schema. An invoice that fails validation remains visible in its last valid state with enough context for a reviewer to resolve and retry it.")],
    validation: [list("Tested duplicate invoices, unmatched purchase orders, partial totals and integration timeouts.", "Verified retry behavior preserves prior approvals and prevents duplicate exports.")],
    results: [list("Automated structured extraction and purchase-order matching with source evidence in one queue.", "Prevented duplicate accounting exports through idempotent approval and export keys.", "Preserved a complete audit trail of field edits, approvals and sync acknowledgements.")],
  },
  stack: ["Python", "FastAPI", "PostgreSQL", "OpenAI API", "Docker"],
};
