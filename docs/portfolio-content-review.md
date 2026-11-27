# Portfolio content review

## Ask each client

- The problem they hired you to solve, the deliverable they received, and one specific observation about the work or collaboration.
- Their preferred full name, role, organization and country.
- Explicit approval for the final quote, attribution and placement on the public portfolio.
- Optional authorization to publish a specific headshot or link to a professional profile.
- Permission to name the relevant project and service, including any details or results they want kept private.

## Technologies to confirm before publishing

These are review candidates. The public list in `src/content/expertise.ts` uses supplied technologies and capabilities. Confirm the tool and the work you used it for before adding it there.

| Area | Candidates |
| --- | --- |
| AI SDKs and model providers | Vercel AI SDK, Anthropic Claude, Google Gemini, Ollama |
| Agents and retrieval | LangChain, LangGraph, LlamaIndex, pgvector, Qdrant |
| Workflow automation | n8n, Make, Zapier |
| Cloud | Google Cloud, Azure, Cloudflare |
| CI/CD and testing | GitHub Actions, GitLab CI, Playwright, Vitest, pytest |
| Authentication | Auth.js, Clerk, Supabase Auth, AWS Cognito |
| Infrastructure | Terraform, Kubernetes, Nginx, Redis, AWS S3 |
| Messages and jobs | Celery, BullMQ, RabbitMQ, AWS SQS |

## Illustrative assets and prompts

The four covers were created with the built-in image generation tool and optimized as WebP. They are stored in `src/preview/assets/`, outside the public asset directory.

The shared prompt requested one wide 3:2, high-fidelity desktop software interface for a fictional development concept. It required a flat, front-on composition with a narrow matte studio margin, realistic rows and columns, correctly spelled product name and heading, and a small “DEMO WORKSPACE” label. The palette was limited to grayscale and muted stone. The prompt excluded stock imagery, gradients, devices, people and client logos.

| Saved asset | Interface prompt |
| --- | --- |
| `project-phoenix.webp` | Dark charcoal desktop engineering console. “Release readiness,” sparse navigation, test and risk indicators, release gate timeline, access and database findings. |
| `flowledger.webp` | Warm ivory accounts payable workspace. “Invoice review,” vendor invoice table, purchase order matches and a drawer for extracted fields and approval. |
| `supportbridge.webp` | Steel-gray “Team inbox.” Three panes for the ticket queue, conversation and suggested reply, and linked customer systems. |
| `signaldesk.webp` | Warm white “Feedback intelligence” workspace. Monochrome feedback trends, theme distribution and source attribution. |

The illustration and its sample data are for local preview. Use genuine product screenshots and substantiated measurements in the public case study.
