export type ServiceSlug = "web-saas-development" | "ai-api-integration" | "ai-application-rescue" | "ai-automation";

type ServiceCapability = { name: string; featured?: boolean };

export type Service = {
  slug: ServiceSlug;
  startingPoint: string;
  category: "Build" | "Integrate" | "Fix" | "Automate";
  title: string;
  description: string;
  headline: string;
  explanation: string;
  problems: readonly string[];
  customers: string;
  capabilities: readonly ServiceCapability[];
  deliverables: readonly string[];
  faqs: readonly { question: string; answer: string }[];
  inquiry: { headline: string; prompt: string; label: string };
};

export const services: readonly Service[] = [
  {
    slug: "web-saas-development",
    startingPoint: "Build a web or SaaS product",
    category: "Build",
    title: "Web & AI SaaS Development",
    description: "Build a reliable MVP, SaaS product or internal tool your customers or team can use.",
    headline: "Turn a product idea into software people can use.",
    explanation: "I build full-stack applications around a specific workflow. We define what the first version needs to do, then build the interface, backend and data model that support it. If AI is part of the product, we decide how its output will be evaluated and what users can do when it gets something wrong.",
    problems: [
      "You have a prototype, but it can’t yet support real users, accounts or data.",
      "Your team runs a critical process across spreadsheets and disconnected tools.",
      "You need to decide which features belong in the first release and how to deploy it.",
    ],
    customers: "Founders preparing a first release, SaaS teams adding an AI feature and operations teams that need a tool built around their workflow.",
    capabilities: [
      { name: "Full-stack web applications", featured: true },
      { name: "SaaS platforms", featured: true },
      { name: "AI-powered products", featured: true },
      { name: "Dashboards and internal tools", featured: true },
      { name: "Backend development" },
      { name: "Database architecture" },
      { name: "Authentication and authorization" },
      { name: "Deployment" },
    ],
    deliverables: [
      "A release scope with defined user flows and acceptance criteria.",
      "A working application with a data model, backend and access controls suited to the product.",
      "A deployed release with checks for critical flows and documentation for handover.",
    ],
    faqs: [
      { question: "What do I need before we start?", answer: "Bring the problem, who experiences it and how they handle it today. Sketches or a prototype help if you have them. We can use those inputs to scope the first release." },
      { question: "Can you build on a prototype I already have?", answer: "Yes. I’ll review the code, data model and deployment first. That review informs which parts we can keep and which need changes before launch." },
      { question: "Can my team take over after launch?", answer: "The handover can include the repository, environment setup, deployment steps and the decisions your team needs to maintain the application." },
    ],
    inquiry: {
      headline: "What does your first release need to do?",
      prompt: "Share who will use it, the workflow you want to support and what you’ve built so far.",
      label: "Discuss a build",
    },
  },
  {
    slug: "ai-api-integration",
    startingPoint: "Connect AI and APIs",
    category: "Integrate",
    title: "AI & API Integration",
    description: "Connect AI models, third-party platforms and existing software so data can move reliably between them.",
    headline: "Make AI and APIs work inside your product.",
    explanation: "I design integrations around the data that needs to move, who can access it and what should happen when a provider fails. That can mean adding model-backed features to an existing app, connecting payment events or retrieving relevant documents for a support workflow.",
    problems: [
      "A useful AI proof of concept lives outside the app your customers already use.",
      "Payment or partner events arrive late, twice or out of order.",
      "Staff copy data between systems because the tools have no reliable connection.",
    ],
    customers: "Product teams with an existing application, engineering teams connecting new vendors and businesses replacing manual handoffs between tools.",
    capabilities: [
      { name: "LLM integration", featured: true },
      { name: "AI-powered features" },
      { name: "Third-party API integration", featured: true },
      { name: "Payment integrations" },
      { name: "Webhooks", featured: true },
      { name: "Document intelligence" },
      { name: "Retrieval-augmented generation", featured: true },
      { name: "Secure system integrations" },
    ],
    deliverables: [
      "An integration map covering data flow, permissions and provider dependencies.",
      "Working endpoints and event handlers with validation and retries where appropriate.",
      "Tests for failure and recovery paths, with operational notes for monitoring the integration.",
    ],
    faqs: [
      { question: "Can you integrate with our existing stack?", answer: "I start by reviewing the app, provider documentation and available test environments. I can then confirm the right integration point and identify limits such as API permissions or rate caps." },
      { question: "How do you handle failures from an external provider?", answer: "I plan for timeouts, duplicates and invalid data up front. Depending on the workflow, that can mean safe retries, duplicate protection, a review step or a clear error for the user." },
      { question: "Can AI use our internal documents?", answer: "Yes, when the source documents and access rules are defined. I can design retrieval around authorized sources and evaluate the feature against representative questions." },
    ],
    inquiry: {
      headline: "Which systems need to talk?",
      prompt: "Tell me what you’re connecting, what data needs to move and what a successful handoff looks like.",
      label: "Discuss an integration",
    },
  },
  {
    slug: "ai-application-rescue",
    startingPoint: "Fix an AI-built application",
    category: "Fix",
    title: "AI Application Rescue",
    description: "Repair, secure and prepare an AI-built application for real users.",
    headline: "Get your app ready for real users.",
    explanation: "I help founders stabilize applications built with AI coding tools. I reproduce the failures, trace them through the code and prioritize issues that put data or critical user flows at risk. The scope follows what the review turns up.",
    problems: [
      "Core flows worked during the demo, then failed with real accounts or production data.",
      "Permissions, database writes or deployments behave inconsistently after successive changes.",
      "You’re unsure which parts of the code can be safely extended and which need repair first.",
    ],
    customers: "Founders with an AI-generated MVP that is stuck before launch, and teams inheriting applications whose critical flows are fragile.",
    capabilities: [
      { name: "Debugging broken functionality", featured: true },
      { name: "Authentication and database fixes", featured: true },
      { name: "Deployment troubleshooting" },
      { name: "Security remediation", featured: true },
      { name: "Performance optimization" },
      { name: "Codebase refactoring" },
      { name: "Testing", featured: true },
      { name: "Production-readiness improvements" },
    ],
    deliverables: [
      "A prioritized review that identifies the affected flows, likely causes and repair order.",
      "Targeted fixes for agreed issues and a record of the decisions that affect future changes.",
      "Regression checks for critical flows and a release checklist for the remaining work.",
    ],
    faqs: [
      { question: "Will you need to rebuild my application?", answer: "I assess what’s working before recommending any rewrite. Targeted fixes are often enough when the underlying data model and architecture can support the product." },
      { question: "What access do you need to assess the app?", answer: "A repository, the steps to reproduce the issue and a test or staging environment are a good start. Use scoped access and sanitized data where possible." },
      { question: "Can you help if the app won’t deploy at all?", answer: "Yes. I can review build logs, dependencies, environment configuration and database migrations to identify what’s blocking deployment and how to verify the fix." },
    ],
    inquiry: {
      headline: "Where is your application breaking?",
      prompt: "Share what should happen, what actually happens and where you first noticed the issue.",
      label: "Discuss an application rescue",
    },
  },
  {
    slug: "ai-automation",
    startingPoint: "Automate a workflow",
    category: "Automate",
    title: "AI & Business Automation",
    description: "Reduce repetitive work and keep people in control of decisions that need judgment.",
    headline: "Take repeatable work off your team’s plate.",
    explanation: "I turn recurring processes into workflows that capture inputs, apply business rules and route exceptions. Rule-based steps stay predictable. AI can help with variable inputs such as documents, with review where the decision carries real consequences.",
    problems: [
      "Staff re-enter the same information from documents, inboxes or forms into multiple tools.",
      "Approvals get lost because ownership, deadlines and exceptions are tracked manually.",
      "An automation needs to handle unusual cases without quietly entering bad data.",
    ],
    customers: "Operations and finance teams with recurring document or approval work, and businesses coordinating processes across multiple tools.",
    capabilities: [
      { name: "Business process automation", featured: true },
      { name: "AI agents" },
      { name: "Document processing", featured: true },
      { name: "Data extraction" },
      { name: "Workflow orchestration", featured: true },
      { name: "System synchronization" },
      { name: "Notifications and reporting" },
      { name: "Human-in-the-loop workflows", featured: true },
    ],
    deliverables: [
      "A workflow map with input sources, business rules, owners and exceptions.",
      "An automation with validation, human review and notifications where the process calls for them.",
      "Representative test cases and a runbook for monitoring, reprocessing and maintaining the workflow.",
    ],
    faqs: [
      { question: "How do you decide which steps to automate?", answer: "We look at how often the work occurs, how consistent the inputs are and what happens if a step is wrong. The first scope should cover a workflow you can test and review with representative inputs." },
      { question: "Can my team approve actions before they happen?", answer: "Yes. A review step can hold a proposed change, show the supporting data and let a named person approve, edit or reject it." },
      { question: "What happens when the workflow fails or sees an unfamiliar input?", answer: "The workflow can flag the record, preserve what it processed and notify the responsible person. We define when it is safe to retry and when it needs a manual decision." },
    ],
    inquiry: {
      headline: "Which workflow should run with less manual effort?",
      prompt: "Describe its inputs, who handles each step and when your team needs to make a decision.",
      label: "Discuss a workflow",
    },
  },
];

export function getService(slug: string | undefined) {
  return services.find((service) => service.slug === slug);
}

export function servicePath(slug: ServiceSlug) {
  return `/services/${slug}`;
}

export function serviceInquiryPath(slug: ServiceSlug) {
  return { pathname: "/contact", query: { service: slug } };
}
