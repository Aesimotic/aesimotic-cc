// Opens the portfolio in a real browser at laptop and phone widths and fails on
// accessibility violations, sideways scrolling, console errors or a missing h1.
// Run with: npm run check:a11y   (first time: npx playwright install chromium)

import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, extname, join, normalize, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";

const siteDir = resolve(
  dirname(fileURLToPath(import.meta.url)),
  "../aesimotic_cc",
);
const pages = ["/", "/404.html"];
const viewports = [
  { name: "laptop", width: 1280, height: 900 },
  { name: "phone", width: 360, height: 780 },
];
const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".pdf": "application/pdf",
  ".xml": "application/xml",
  ".txt": "text/plain",
  ".mp4": "video/mp4",
};

// A minimal static file server, so the check needs nothing else running.
const server = createServer((request, response) => {
  const urlPath = decodeURIComponent(new URL(request.url, "http://x").pathname);
  let file = join(siteDir, normalize(urlPath));
  if (!file.startsWith(siteDir)) file = siteDir;
  if (existsSync(file) && statSync(file).isDirectory()) {
    file = join(file, "index.html");
  }
  if (!existsSync(file) && existsSync(`${file}.html`)) file = `${file}.html`;

  if (!existsSync(file)) {
    response.writeHead(404, { "Content-Type": contentTypes[".html"] });
    response.end(readFileSync(join(siteDir, "404.html")));
    return;
  }
  response.writeHead(200, {
    "Content-Type":
      contentTypes[extname(file).toLowerCase()] ?? "application/octet-stream",
  });
  response.end(readFileSync(file));
});

await new Promise((done) => server.listen(0, "127.0.0.1", done));
const baseUrl = `http://127.0.0.1:${server.address().port}`;

// Set CHROME_PATH to use a browser that is already installed.
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || undefined,
});
const problems = [];

for (const path of pages) {
  for (const viewport of viewports) {
    const label = `${path} at ${viewport.name} width (${viewport.width}px)`;
    const context = await browser.newContext({ viewport });
    const page = await context.newPage();
    const consoleErrors = [];
    page.on("console", (message) => {
      if (message.type() === "error") consoleErrors.push(message.text());
    });
    page.on("pageerror", (error) => consoleErrors.push(String(error)));

    await page.goto(baseUrl + path, { waitUntil: "networkidle" });

    const layout = await page.evaluate(() => ({
      overflow:
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
      headings: document.querySelectorAll("h1").length,
    }));
    if (layout.overflow > 0) {
      problems.push(`${label}: page scrolls sideways by ${layout.overflow}px`);
    }
    if (layout.headings !== 1) {
      problems.push(`${label}: expected one h1, found ${layout.headings}`);
    }
    for (const error of consoleErrors) {
      problems.push(`${label}: console error: ${error}`);
    }

    const results = await new AxeBuilder({ page })
      .withTags([
        "wcag2a",
        "wcag2aa",
        "wcag21a",
        "wcag21aa",
        "wcag22aa",
        "best-practice",
      ])
      .analyze();
    for (const violation of results.violations) {
      problems.push(
        `${label}: ${violation.id} (${violation.impact}): ${violation.help}, ${violation.nodes.length} element(s), first: ${violation.nodes[0].target.join(" ")}`,
      );
    }

    console.log(
      `Checked ${label}: ${results.violations.length} accessibility violation(s)`,
    );
    await context.close();
  }
}

await browser.close();
server.close();

if (problems.length > 0) {
  console.error(`\n${problems.length} problem(s) found:`);
  for (const problem of problems) console.error(`  - ${problem}`);
  process.exit(1);
}

console.log("\nAccessibility and layout check passed.");
