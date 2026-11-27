# SignalDesk walkthrough narration

Read each section at its chapter marker in [chapters.txt](chapters.txt), leaving short pauses to inspect the highlighted controls and results. The finished recording uses on-screen captions.

## The product

SaaS teams collect feedback in support threads, surveys, spreadsheets and internal handoffs. The hard part is seeing when different messages describe the same issue, and deciding what to build when several customers are asking for different things. SignalDesk brings those records into one workspace. This is Formline, a fictional project management company. The dashboard compares the selected period against the one before it. I can switch to sentiment, see which themes are emerging, and leave the dashboard along a link that carries the relevant filters into the evidence.

## Feedback evidence

The inbox is where the original message stays visible. I’ll search for Slack, then open one record. The detail drawer shows what the person wrote, the account and source, and the application’s classification. That gives a reviewer enough context to decide whether two complaints really point to the same problem. The account view answers a different question. It shows which customer relationships and segments generate that evidence.

## CSV ingestion

The developer-facing routes share an intake boundary with the rest of the app. For a product team, the quickest way to see that boundary is the CSV workbench. I upload a sample and check the mapped columns. This file has ten accepted rows, a duplicate and an invalid row. The preview shows each reason before the upload is confirmed. Confirmation queues an import, and the worker checks the records again before writing. We can see the completed job, then open the Slack complaint it created to confirm the analysis is present.

## Themes and sentiment

The recording runs on the local analysis path. It uses a sentiment lexicon and a small hashed embedding. The database compares compatible vectors inside the active workspace. If a named theme fits, the app can group the message with it. Here two differently worded messages created a new Geofence theme. When I open the theme, I can see the supporting text and understand why it was grouped. A hosted AI provider is an optional configuration for sentiment, embeddings and summaries. The recording uses the local path throughout.

## Prioritization

This matrix answers a product planning question. Which requests look valuable relative to the effort required? The score combines relevant evidence, account reach, capped account value, severity and strategic importance, then divides by effort. I’ll change the effort estimate for reliable Slack delivery. The score increases. The supporting requests stay the same, so the reason for the change is visible to another teammate.

## Reports and delivery

A dashboard is useful while you’re inside the product. An exported report needs a stable reference to a period and its evidence. I generate a report for the shown dates and open its stored result. It compares the same period across sentiment, customer signals and actions the team can review. Sending mail is a separate job. Here is the actual message captured in Mailpit, the local SMTP inbox.

## Workspace boundaries

SignalDesk uses the workspace as the boundary for customer data and permissions. I’ll switch from Formline to Relayforge. That loads a different dashboard and data set. Back in Formline, I switch to a viewer account. The viewer can inspect feedback and has a read-only interface. Membership and permission checks are also enforced by the API.

## Subscription limits

Billing shows the current plan and allowance for the workspace. This demo uses the local sandbox. I open the Scale plan, review the change and confirm it. The new limits and plan are reflected in the screen. The project separately supports Stripe test-mode integration. This walkthrough uses the sandbox.

## API and webhooks

The developer guide documents authentication, request payloads, receipt responses and error handling. I sent a feedback request and a webhook with a disposable workspace key. Its secret stayed off-camera. The webhook was submitted twice with the same event ID. The history shows two attempts and one accepted feedback record. Its receipt leads to that record, and Processing Activity shows the background analysis. That lets a team follow the result from an external system into the actual workspace.

## The decision

SignalDesk follows feedback from intake to a reviewable product decision. The application keeps original evidence close to every major step. It brings together full-stack development, tenant-scoped data, analysis, queue processing, and delivery in one working showcase. All customer data shown here is synthetic.
