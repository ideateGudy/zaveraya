import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const BASE_URL = process.env.QA_BASE_URL || "http://localhost:3100";
const SCREENSHOT_DIR = path.join(process.cwd(), ".qa-screenshots");

const ROUTES = [
  "/",
  "/events",
  "/events/royal-emerald-banquet",
  "/events/obsidian-gala-night",
  "/events/evening-of-remembrance",
  "/studio",
  "/studio?tab=walkthroughs",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
];

const VIEWPORTS = [
  { name: "390", width: 390, height: 844 },
  { name: "768", width: 768, height: 1024 },
  { name: "1440", width: 1440, height: 900 },
];

const THEMES = ["light", "dark"];

async function launchBrowser() {
  try {
    return await chromium.launch({ channel: "chrome" });
  } catch {
    return await chromium.launch({ channel: "msedge" });
  }
}

async function run() {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
  const browser = await launchBrowser();
  const errors = [];
  const lcpResults = [];

  // 1. Matrix: every route x 3 viewports x 2 themes
  for (const vp of VIEWPORTS) {
    for (const theme of THEMES) {
      const ctx = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
      });
      const page = await ctx.newPage();
      page.setDefaultTimeout(15000);

      page.on("console", (msg) => {
        if (msg.type() === "error") {
          errors.push(`[${vp.name}/${theme}] console.error: ${msg.text()}`);
        }
      });
      page.on("pageerror", (err) => {
        errors.push(`[${vp.name}/${theme}] pageerror: ${err.message}`);
      });
      page.on("response", (res) => {
        if (res.status() >= 400 && !res.url().includes("favicon")) {
          errors.push(`[${vp.name}/${theme}] HTTP ${res.status()} on ${res.url()}`);
        }
      });

      await page.addInitScript((t) => {
        localStorage.setItem("zaveraya-theme", t);
        localStorage.setItem("zaveraya-cookie-consent", "declined");
      }, theme);

      for (const route of ROUTES) {
        const slugName =
          route === "/"
            ? "home"
            : route.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "");

        await page.goto(`${BASE_URL}${route}`, { waitUntil: "load" });
        await page.waitForTimeout(300);

        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth
        );
        if (overflow) {
          errors.push(`[${vp.name}/${theme}] Horizontal overflow on ${route}`);
        }

        // Check tap targets >= 44px on visible main/header interactive controls
        const smallTargets = await page.evaluate(() => {
          const bad = [];
          const els = document.querySelectorAll(
            "header a, header button, main button, main select, main input:not([type='checkbox']), main a"
          );
          for (const el of els) {
            const r = el.getBoundingClientRect();
            if (r.width === 0 || r.height === 0) continue;
            if (r.width < 43.5 || r.height < 43.5) {
              bad.push(
                `${el.tagName}:${el.getAttribute("aria-label") || el.textContent?.trim() || el.id} (${Math.round(r.width)}x${Math.round(r.height)})`
              );
            }
          }
          return bad;
        });
        if (smallTargets.length) {
          errors.push(
            `[${vp.name}/${theme}] ${route} targets <44px: ${smallTargets.slice(0, 5).join(", ")}`
          );
        }

        // Measure LCP/CLS on mobile-390 light for the 4 key routes
        if (
          vp.name === "390" &&
          theme === "light" &&
          ["/", "/events", "/events/royal-emerald-banquet", "/studio"].includes(route)
        ) {
          const vitals = await page.evaluate(async () => {
            let lcp = 0;
            let cls = 0;
            new PerformanceObserver((list) => {
              const entries = list.getEntries();
              const last = entries[entries.length - 1];
              if (last) lcp = last.startTime;
            }).observe({ type: "largest-contentful-paint", buffered: true });
            new PerformanceObserver((list) => {
              for (const entry of list.getEntries()) {
                if (!entry.hadRecentInput) cls += entry.value;
              }
            }).observe({ type: "layout-shift", buffered: true });
            await new Promise((r) => setTimeout(r, 250));
            return { lcp: Math.round(lcp), cls: Number(cls.toFixed(4)) };
          });
          lcpResults.push({ route, ...vitals });
          if (vitals.lcp > 2500) {
            errors.push(`[390/light] ${route} LCP ${vitals.lcp}ms > 2500ms`);
          }
          if (vitals.cls > 0.1) {
            errors.push(`[390/light] ${route} CLS ${vitals.cls} > 0.1`);
          }
        }

        await page.screenshot({
          path: path.join(SCREENSHOT_DIR, `${slugName}-${vp.name}-${theme}.png`),
          fullPage: false,
        });
      }

      await ctx.close();
    }
  }

  // 2. End-to-end interactions + client navigation + hard refresh mid-scroll
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    page.setDefaultTimeout(15000);

    // Cookie notice + Theme toggle
    await page.goto(`${BASE_URL}/`, { waitUntil: "load" });
    await page.locator("[aria-label='Cookie notice'] button", { hasText: "Accept all" }).click();
    await page.locator("header button[aria-pressed]").click();
    if (!(await page.evaluate(() => document.documentElement.classList.contains("dark")))) {
      errors.push("ThemeToggle did not apply dark class");
    }

    // Hard refresh mid-scroll on /
    await page.evaluate(() => window.scrollTo({ top: 1400, behavior: "instant" }));
    await page.reload({ waitUntil: "load" });
    await page.waitForTimeout(400);
    const heroOpAfterReload = await page
      .locator("section[aria-label='Hero']")
      .evaluate((el) => parseFloat(getComputedStyle(el).opacity));
    if (heroOpAfterReload < 0.9) {
      errors.push("Hero stuck at low opacity after hard refresh mid-scroll");
    }

    // Client-side navigation away and back
    await page.locator("header nav a[href='/events']").click();
    await page.waitForURL("**/events");
    await page.locator("header nav a[href='/']").click();
    await page.waitForURL(`${BASE_URL}/`);
    await page.waitForTimeout(350);
    const mainOp = await page
      .locator("main")
      .evaluate((el) => parseFloat(getComputedStyle(el).opacity));
    if (mainOp !== 1) errors.push(`Main wrapper opacity ${mainOp} after client nav`);

    await ctx.close();
  }

  await browser.close();

  console.log("Mobile 390 Web Vitals:", lcpResults);
  if (errors.length) {
    console.error("QA ERRORS:\n" + errors.join("\n"));
    process.exit(1);
  }
  console.log("ALL QA CHECKS PASSED!");
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
