import assert from "node:assert/strict";
import { test } from "node:test";
import { chromium } from "playwright";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const origin = process.env.E2E_BASE_URL || "http://127.0.0.1:3000";
const development = process.env.E2E_DEVELOPMENT === "true";
const services = ["web-saas-development", "ai-api-integration", "ai-application-rescue", "ai-automation"];
const projectSlugs = ["signaldesk", "supportbridge", "project-phoenix", "flowledger"];
const widths = [320, 375, 390, 430, 768, 1024, 1440, 1920];

test("portfolio routes, accessibility, navigation and inquiry states", async () => {
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE });
  try {
    const page = await browser.newPage({ baseURL: origin, reducedMotion: "reduce" });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error" && !message.text().includes("status of 503")) errors.push(message.text());
    });

    async function load(route, width = 390) {
      await page.setViewportSize({ width, height: 900 });
      const response = await page.goto(new URL(route, origin).href, { waitUntil: "domcontentloaded" });
      assert.equal(response.status(), 200, route);
      await page.evaluate(() => document.fonts.ready);
    }

    await load("/");
    assert.match(await page.locator(".hero-identity").innerText(), /Working with clients worldwide/);
    assert.doesNotMatch(await page.content(), /based in|Ghana/i);
    const hasWork = await page.locator('nav[aria-label="Primary"] a[href="/projects"]').count();
    const featured = page.getByRole("region", { name: "Featured Work" });
    if (development) {
      assert.ok(hasWork);
      assert.ok(await featured.getByText(/Illustrative concept/).count());
      assert.equal(await page.getByText("Illustrative samples", { exact: true }).count(), 1);
    } else {
      assert.equal(await page.getByText("Illustrative samples", { exact: true }).count(), 0);
    }
    const activeProjects = [];
    if (hasWork) {
      const featuredPaths = await featured.locator("a[href^='/projects/']").evaluateAll((links) => links.map((link) => link.pathname));
      assert.equal(await featured.getByRole("link", { name: "View all projects" }).getAttribute("href"), "/projects");
      await load("/projects");
      assert.equal(await page.getByRole("heading", { level: 1, name: "All Projects" }).count(), 1);
      activeProjects.push(...await page.locator("main a[href^='/projects/']").evaluateAll((links) =>
        [...new Set(links.map((link) => link.pathname))],
      ));
      assert.equal(featuredPaths.length, Math.min(activeProjects.length, 4));
      assert.ok(featuredPaths.every((path) => activeProjects.includes(path)));
      assert.doesNotMatch(await page.locator("main").innerText(), /personal project|client project|client engagement|self-initiated/i);
    } else {
      assert.equal(await featured.count(), 0);
      assert.equal((await page.request.get(new URL("/projects", origin).href)).status(), 404);
    }
    await load("/about");
    assert.doesNotMatch(await page.content(), /based in|Ghana|Kwame Nkrumah/i);
    if (development || activeProjects.includes("/projects/signaldesk")) {
      await load("/projects/signaldesk");
      assert.equal(await page.getByRole("heading", { level: 1, name: "SignalDesk" }).count(), 1);
      assert.equal(await page.getByRole("link", { name: "Open-source notice" }).count(), 1);
      assert.equal(await page.getByRole("heading", { name: "Technical architecture" }).count(), 1);
      assert.equal(await page.locator(".walkthrough-player, video").count(), 0);
      assert.equal(await page.locator("article > .case-study > .project-figure img").count(), 1);
    }

    const routes = ["/", "/services", "/about", "/contact", "/privacy", ...services.map((slug) => "/services/" + slug),
      ...(hasWork ? ["/projects", ...activeProjects] : [])];
    const checkedLinks = new Set();
    for (const width of widths) {
      for (const route of routes) {
        await load(route, width);
        const layout = await page.evaluate(() => {
          const targets = [...document.querySelectorAll("main h1, main h2, main h3, main summary, main label, main .action, footer a")];
          return {
            overflow: document.documentElement.scrollWidth - innerWidth,
            clipped: targets.filter((node) => {
              if (!node.getClientRects().length) return false;
              const range = document.createRange();
              range.selectNodeContents(node);
              return [...range.getClientRects()].some((rect) => rect.left < -0.5 || rect.right > innerWidth + 0.5);
            }).map((node) => node.textContent),
          };
        });
        assert.deepEqual(layout, { overflow: 0, clipped: [] }, route + " @ " + width);

        if (width === 390) {
          assert.equal(await page.locator("main h1").count(), 1, route);
          await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
          const violations = await page.evaluate(async () => {
            const report = await axe.run({ runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] } });
            return report.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) }));
          });
          assert.deepEqual(violations, [], route);
          const links = await page.locator("a[href]").evaluateAll((nodes) => nodes.map((node) => node.href));
          for (const href of links) {
            if (checkedLinks.has(href)) continue;
            checkedLinks.add(href);
            const link = new URL(href);
            if (link.origin !== new URL(origin).origin) {
              assert.ok(["mailto:", "https:", "http:"].includes(link.protocol), href);
              continue;
            }
            const target = await page.request.get(link.origin + link.pathname + link.search);
            assert.equal(target.status(), 200, href);
            if (link.hash) assert.ok((await target.text()).includes('id="' + link.hash.slice(1) + '"'), href);
          }
        }
      }
    }

    for (const slug of projectSlugs) {
      const route = "/projects/" + slug;
      if (!activeProjects.includes(route)) assert.equal((await page.request.get(new URL(route, origin).href)).status(), 404, route);
    }
    const previewAliases = [
      ["/portfolio-preview", "/"],
      ["/portfolio-preview/projects", "/projects"],
      ...projectSlugs.map((slug) => [`/portfolio-preview/projects/${slug}`, `/projects/${slug}`]),
    ];
    for (const [alias, destination] of previewAliases) {
      const response = await page.request.get(new URL(alias, origin).href, { maxRedirects: 0 });
      assert.equal(response.status(), development ? 307 : 404, alias);
      if (development) assert.equal(response.headers().location, destination);
    }
    for (const slug of projectSlugs) {
      const route = `/portfolio-preview/media/${slug}`;
      const response = await page.request.get(new URL(route, origin).href);
      const available = development && slug !== "signaldesk";
      assert.equal(response.status(), available ? 200 : 404, route);
      if (available) assert.equal(response.headers()["content-type"], "image/webp");
    }
    assert.equal((await page.request.get(new URL("/missing-page", origin).href)).status(), 404);

    await load("/");
    await page.waitForLoadState("networkidle");
    await page.keyboard.press("Tab");
    assert.equal(await page.evaluate(() => document.activeElement.textContent), "Skip to content");
    await page.keyboard.press("Enter");
    assert.equal(await page.evaluate(() => document.activeElement.id), "main-content");
    const menu = page.getByRole("button", { name: "Menu" });
    await menu.focus();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Tab");
    assert.equal(await page.evaluate(() => document.activeElement.textContent), hasWork ? "Work" : "Services");
    await page.keyboard.press("Escape");
    assert.equal(await menu.getAttribute("aria-expanded"), "false");
    assert.equal(await page.evaluate(() => document.activeElement.textContent), "Menu");

    await menu.click();
    await page.locator(".primary-nav > .action").focus();
    await page.keyboard.press("Tab");
    assert.equal(await menu.getAttribute("aria-expanded"), "false");
    for (const route of ["/", ...services.map((slug) => "/services/" + slug)]) {
      await load(route);
      for (const faq of await page.locator(".faq-list summary").all()) {
        await faq.focus();
        await page.keyboard.press("Space");
        assert.equal(await faq.locator("..").evaluate((element) => element.open), true);
        await page.keyboard.press("Enter");
        assert.equal(await faq.locator("..").evaluate((element) => element.open), false);
      }
    }

    await load("/contact");
    if (await page.locator(".inquiry-form").count()) {
      for (const service of services) {
        await load("/services/" + service);
        await page.locator(".service-intro-actions .action").click();
        const option = page.locator("#inquiry-service");
        await option.waitFor();
        assert.equal(await option.inputValue(), service);
      }

      await load("/contact?service=ai-automation");
      await page.waitForLoadState("networkidle");
      const submit = page.getByRole("button", { name: "Send inquiry" });
      await submit.click();
      const summary = page.locator(".inquiry-error");
      await summary.waitFor();
      await summary.getByRole("link", { name: "Enter your email address." }).click();
      assert.equal(await page.evaluate(() => document.activeElement.id), "inquiry-email");

      let requests = 0;
      await page.route("**/api/inquiries", async (route) => {
        requests++;
        await route.fulfill({
          status: requests === 1 ? 503 : 200,
          json: requests === 1 ? { message: "Test delivery failure." } : { ok: true },
        });
      });
      await page.locator("#inquiry-name").fill("Local Test");
      await page.locator("#inquiry-email").fill("local@example.test");
      await page.locator("#inquiry-description").fill("Local browser test submission.");
      await submit.click();
      await summary.getByText("Test delivery failure.").waitFor();
      assert.equal(await page.locator("#inquiry-description").inputValue(), "Local browser test submission.");
      await submit.click();
      await page.getByRole("heading", { name: "Inquiry submitted." }).waitFor();
      assert.equal(requests, 2);
    } else {
      assert.equal(await page.getByRole("heading", { name: "The inquiry form is temporarily unavailable." }).count(), 1);
    }

    const noScript = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 800 } });
    const fallback = await noScript.newPage();
    await fallback.goto(origin);
    assert.equal(await fallback.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Services" }).isVisible(), true);
    await noScript.close();
    assert.deepEqual(errors, []);
    console.log(routes.length * widths.length + " route/viewport checks and " + checkedLinks.size + " unique links");
  } finally {
    await browser.close();
  }
});
