# Isaac Hevi portfolio

A commercial portfolio for Isaac Hevi’s independent software practice. The site runs on Next.js and includes four service pages, project and testimonial publishing controls, and a project inquiry form.

## Run locally

Use a current Node.js 22 LTS or later.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Keep `SITE_INDEXABLE=false` locally. The form stays unavailable until a delivery provider is configured. Set `SITE_EMAIL` if you need to override the public address.

### Before a release

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm start
```

For browser tests, install Chromium and run the suite in another terminal while the production server runs. The test suite intercepts form submission in the browser and never sends test mail through a live provider.

```sh
npx playwright install chromium
npm run test:e2e
```

Set `E2E_BASE_URL` if the site runs on a different port. Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to use an existing Chrome or Chromium binary.

## Deploy for $0 upfront

Use a **Netlify Free** project and its included HTTPS `netlify.app` subdomain. Netlify explicitly permits commercial projects on Free and its 300 monthly credits have a hard limit. A site can pause if it exhausts its credits. Vercel Hobby is limited to personal, non-commercial use, so this client-acquisition site needs a different plan or host. [Netlify commercial use](https://www.netlify.com/platform/) · [Netlify credit limits](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/) · [Vercel Hobby terms](https://vercel.com/docs/plans/hobby)

1. Push this folder to a Git repository you control. A private repository keeps draft copy out of public source history. Check that `.env.local` stays untracked.
2. In Netlify, choose **Add new project → Import an existing project**. Connect your Git provider, select the repository and choose the production branch. Use the Free plan.
3. Keep the base directory at the repository root, the build command at `npm run build`, and the publish directory at `.next`. These settings and Node.js 22 are in `netlify.toml`. Let Netlify detect Next.js and apply its OpenNext adapter, which supports the app’s server routes and image optimization. [Next.js on Netlify](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/)
4. Set `SITE_URL` to the assigned HTTPS production address, such as `https://your-site.netlify.app`. In **Project configuration → Environment variables**, add your public `SITE_EMAIL` and one delivery provider from the next section. Keep secrets in this dashboard. If scopes are available, use **Builds** and **Functions** for the production environment and leave live keys unset on Deploy Previews. [Netlify environment variables](https://docs.netlify.com/build/environment-variables/overview/)
5. Deploy and verify the public pages, then send one inquiry through the hosted form and confirm it arrives in your inbox. Test replies using the inquiry’s Reply-To. Review the privacy notice against your hosting, email and retention practices.
6. Set `SITE_INDEXABLE=true` for the production deploy context only, then redeploy. Check `/robots.txt`, `/sitemap.xml`, and the homepage canonical. Deploy Previews and branch deployments stay excluded from indexing.

### Inquiry setup without buying a domain

A consumer Google account that permits public Apps Script web-app deployments can use the included mail script. The project owner authorizes the script once. The visitor uses the portfolio form without a Google sign-in. Google lists a consumer quota of 100 email recipients per day for Apps Script, shared with that account’s other scripts. [Google web apps](https://developers.google.com/apps-script/guides/web) · [Apps Script quotas](https://developers.google.com/apps-script/guides/services/quotas)

1. Open [Google Apps Script](https://script.google.com/) and create a project. Replace the editor contents with `deployment/InquiryMailer.gs`.
2. Generate a server secret with `openssl rand -hex 32`. In **Project Settings → Script properties**, set `INQUIRY_SECRET` to that value and `INQUIRY_INBOX` to the email address where you want inquiries to arrive.
3. In the editor, select `authorizeMailer` and click **Run**. Follow Google’s authorization prompt. This step does not send mail.
4. Click **Deploy → New deployment**, select **Web app**, set **Execute as** to **Me**, and set **Who has access** to **Anyone**. Deploy and copy the URL ending in `/exec`. If the account administrator prevents anonymous web apps, use an eligible account or the Resend option below.
5. In Netlify’s production environment, set `INQUIRY_PROVIDER=apps-script`, `APPS_SCRIPT_INQUIRY_URL` to the `/exec` URL, and `APPS_SCRIPT_INQUIRY_SECRET` to the same secret. Redeploy and verify inbox receipt before enabling indexing.

The server signs each request. Google sends only to the inbox held in Script properties. The script uses short-lived request references to avoid repeat delivery and the website requires a matching receipt before it confirms submission. Only use a Google account you control and rotate the secret in both places if exposed.

### Alternative when you already own a sender domain

Set `INQUIRY_PROVIDER=resend`, verify a domain or subdomain in Resend, and set `RESEND_API_KEY`, `INQUIRY_FROM_EMAIL` and `INQUIRY_TO_EMAIL`. The last value defaults to `SITE_EMAIL` when present. Resend lists a $0 transactional tier of 3,000 emails per month and 100 per day. The site uses Resend’s idempotency keys for safe retries. [Resend pricing](https://resend.com/pricing?product=transactional) · [Sender verification](https://resend.com/docs/dashboard/domains/introduction)

### Add your own domain later

In Netlify, open **Domain management → Production domains**, add the domain you own, and complete the DNS and TLS steps shown there. Make it the primary domain. Replace `SITE_URL` with the new HTTPS origin and redeploy. Verify the old address redirects to the chosen domain, then recheck canonical URLs and the inquiry form. [Netlify custom domains](https://docs.netlify.com/manage/domains/get-started-with-domains/)

## What to edit

| To change | File or setting |
| --- | --- |
| Name, professional title, positioning, social profiles, availability | `src/config/site.ts`. Keep socials empty and availability `null` until confirmed. |
| Personal background and About copy | `src/content/about.ts` |
| Homepage and credentials | `src/content/home.ts` |
| Profile photograph | Replace `profile-pic.png` or edit `portrait` in `src/config/site.ts`. |
| Public email | Edit `publicEmail` in `src/config/site.ts`, or set `SITE_EMAIL` to override it. |
| Services, capabilities and service FAQs | `src/content/services.ts` |
| Technical expertise | `src/content/expertise.ts`. Add verified skills only. |
| Homepage FAQs | `src/content/faqs.ts` |
| Projects | `src/content/projects.ts` |
| Testimonials | `src/content/testimonials.ts` |
| Privacy copy | `src/content/privacy.ts`. Confirm the actual service providers, mailbox handling, retention, and contact details before public launch. |

### Change your portrait

Replace `profile-pic.png` with your new photo or update the image import in `src/config/site.ts`. The homepage and About page fit it inside a small, circular avatar. Choose a photo with a little space above your head and around your shoulders.

### Review the complete portfolio locally

Run `npm run dev` and open [the homepage](http://127.0.0.1:3000/). Featured Work includes draft concepts and the testimonial section includes labeled samples. Use **Work** to open the project index and case studies. The older preview links redirect to the regular pages during development. Production builds show published projects and approved testimonials only.

### Publish work and testimonials

- **Projects.** In `src/content/projects.ts`, complete the draft record’s `caseStudy` with the problem, implementation decisions and demonstrated results you can verify. Choose a service category for the work. Put real screenshots in `public/images/` and set each image’s `src`, `width`, `height`, and `alt` to match. Set `status` to `published` and rebuild after checking the case study and links. Every published entry appears in **All Projects**. The homepage shows up to four in ascending `featuredRank` order, followed by unranked entries in content order if there are open slots. Illustrative content lives separately in `src/preview/`.
- **Testimonials.** In `src/content/testimonials.ts`, add a unique `id`, the confirmed `clientName`, and an approved `quote`. Add optional role, company, country, service, project, HTTPS profile link, authorized photo, display order, or featured status. Set `status` to `published` only after approval. Keep unapproved photos outside `public/`. Public testimonial project links require a published project.

See the [content review checklist](docs/portfolio-content-review.md) for the mockup prompts, additional technologies to confirm, and a short client testimonial request checklist.

The SignalDesk case study uses screenshots from the working application. See [SignalDesk verification and publishing](docs/signaldesk-showcase.md) to review and publish the case study.

### Optional analytics

Analytics starts disabled. To use a self-hosted Umami instance you already operate, add its HTTPS origin to `UMAMI_URL`, its site identifier to `UMAMI_WEBSITE_ID`, and set `ANALYTICS_ENABLED=true`. It sends allowlisted event names and page paths through the server. It respects browser privacy signals and omits inquiry content, query strings, referrers and visitor identifiers. Treat reports as event counts. [Umami event API](https://docs.umami.is/docs/api/sending-stats)

## Runtime notes

The contact endpoint checks same-origin requests and bounds and validates the JSON body. Its honeypot and request caps apply to each running instance. The application keeps no inquiry database. The CSP allows the inline scripts Next.js uses to hydrate the static pages and blocks inline event handlers, third-party scripts and frames.
