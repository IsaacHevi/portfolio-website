export const workingPrinciples = [
  {
    title: "Start with the business problem",
    description: "Identify what people need to do, what holds them up and how we’ll know the change is useful. Those answers guide the scope and deliverables.",
  },
  {
    title: "Give AI a clear job",
    description: "Build on sound data, application logic and access controls. Use AI where it serves a defined purpose, then decide how to check its output and handle uncertainty.",
  },
  {
    title: "Work directly with the developer",
    description: "You’ll discuss decisions and trade-offs with me, the person building the software. I’ll flag changes to scope and explain what they mean for the work.",
  },
  {
    title: "Build for the next change",
    description: "Keep the code understandable, test the flows people rely on and document how the system works. Plan access, deployment and handover as part of the build.",
  },
] as const;

export const engagementProcess = [
  { title: "Discovery", description: "Understand the problem, what the business needs to achieve and how the existing systems work." },
  { title: "Scope & Proposal", description: "Agree on deliverables, pricing, timeline and who’s responsible for what before work begins." },
  { title: "Development", description: "Build the agreed solution and share progress, decisions and questions as the work takes shape." },
  { title: "Testing & Refinement", description: "Check functionality, reliability and relevant security requirements, then address issues within the agreed scope." },
  { title: "Delivery", description: "Deploy or hand over the solution, source code and documentation according to the agreement." },
  { title: "Support", description: "Provide the post-delivery assistance agreed for the project." },
] as const;
