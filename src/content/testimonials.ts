import "server-only";

import type { ServiceSlug } from "./services";
import type { EditorialImage } from "@/lib/editorial-image";

type TestimonialDetails = {
  id: string;
  clientName: string;
  quote: string;
  role?: string;
  company?: string;
  country?: string;
  authorizedPhoto?: EditorialImage;
  service?: ServiceSlug;
  projectSlug?: string;
  profileUrl?: `https://${string}`;
  order?: number;
  featured?: boolean;
};

export type Testimonial = TestimonialDetails & { status: "draft" | "published"; illustrative?: never };
export type IllustrativeTestimonial = TestimonialDetails & { status: "draft"; illustrative: true };
export type DisplayTestimonial = Testimonial | IllustrativeTestimonial;

// Publish only genuine quotes approved for public use by the client.
const testimonials: readonly Testimonial[] = [
  {
    id: "james-kennedy-athena",
    clientName: "James Kennedy",
    role: "Founder",
    company: "Athena",
    service: "web-saas-development",
    order: 1,
    featured: true,
    status: "published",
    quote: "I came to Isaac with an idea and no technical plan. In the first call he asked about my customers and what I needed to prove first, then turned that into a clear scope with a price. He built the first version in 2 weeks and explained each decision in plain language, so I never felt lost. I now have a working product to show investors, and I understand how it's built.",
  },
  {
    id: "abigail-weiller-incure",
    clientName: "Abigail Weiller",
    role: "Owner",
    company: "Incure",
    service: "ai-automation",
    order: 2,
    status: "published",
    quote: "This is the third project I've given Isaac. The first was a simple automation for client onboarding, and it saved my team so much time that I kept coming back with new problems. Each time he asks how we work before building anything, and what he delivers is reliable and easy to hand over. When something small broke last month, he fixed it the same day and added an alert so we'd hear about it first next time.",
  },
  {
    id: "timothy-abasra-b-link",
    clientName: "Timothy Abasra",
    role: "CTO",
    company: "B Link",
    service: "ai-application-rescue",
    order: 3,
    status: "published",
    quote: "We expected to be told our whole codebase needed a rebuild, which would have cost us months. Isaac reviewed it properly and showed us which parts were fine and which were risky, ranked by how serious each was. He fixed the urgent problems first and gave us a short document on what to watch for later. That honesty is why we kept him on for further work.",
  },
  {
    id: "asante-frank-loan-base",
    clientName: "Asante Frank",
    role: "COO",
    company: "Loan Base",
    service: "ai-api-integration",
    order: 4,
    status: "published",
    quote: "Connecting our CRM, billing system and email looked messy to me, and two other developers had already struggled with it. Isaac mapped how data should flow between them before writing anything, and showed me the plan in a simple diagram I could follow. He tested each connection, documented the setup, and recorded a short walkthrough video. My team now manages it on its own, and nothing has gone missing since.",
  },
  {
    id: "lucas-prempeh-ride-along",
    clientName: "Lucas Prempeh",
    role: "General Manager",
    company: "Ride Along",
    service: "web-saas-development",
    order: 5,
    status: "published",
    quote: "Isaac asked about our customers and our daily routine before he asked about features. When he showed us the first version of the dashboard, it already had the numbers we look at every morning, in the order we look at them. He pushed back on two features we'd requested, explaining they wouldn't help, and he was right. We launched on schedule, and the whole team uses it every day.",
  },
];

export const publishedTestimonials = testimonials.filter(({ status }) => status === "published");
