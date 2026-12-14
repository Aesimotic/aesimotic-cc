// Checks the published folder for broken local links, files that should never
// be published, and text that suggests an assessment document slipped in.
// Run with: npm run check:site

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, extname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const siteDir = resolve(
  dirname(fileURLToPath(import.meta.url)),
  "../aesimotic_cc",
);
const problems = [];

// Source and office files belong in private storage, not on the website.
const blockedExtensions = new Set([
  ".docx",
  ".doc",
  ".xlsx",
  ".pptx",
  ".accdb",
  ".pkt",
  ".psd",
  ".ai",
  ".env",
  ".log",
  ".bak",
]);
const blockedFolders = new Set(["_notes", "node_modules", ".git"]);

// Wording found on assessment cover sheets, which carry student and teacher details.
const privacyPatterns = [
  /student\s*id/i,
  /teacher\s*\/\s*assessor/i,
  /@bendigotafe\.edu\.au/i,
];
const textExtensions = new Set([
  ".html",
  ".css",
  ".js",
  ".xml",
  ".txt",
  ".json",
  ".svg",
]);

function walk(dir) {
  const files = [];
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) {
      if (blockedFolders.has(name)) {
        problems.push(`Folder should not be published: ${show(path)}`);
      } else {
        files.push(...walk(path));
      }
    } else {
      files.push(path);
    }
  }
  return files;
}

function show(path) {
  return relative(siteDir, path) || ".";
}

// A link target exists if it is a file, a folder with index.html, or a page
// Cloudflare serves without its .html extension.
function targetExists(path) {
  if (existsSync(path)) {
    return (
      !statSync(path).isDirectory() || existsSync(join(path, "index.html"))
    );
  }
  return existsSync(`${path}.html`);
}

const files = walk(siteDir);

for (const file of files) {
  const extension = extname(file).toLowerCase();

  if (blockedExtensions.has(extension)) {
    problems.push(`File type should not be published: ${show(file)}`);
  }

  if (!textExtensions.has(extension)) continue;
  const text = readFileSync(file, "utf8");

  for (const pattern of privacyPatterns) {
    if (pattern.test(text)) {
      problems.push(
        `Possible assessment details (${pattern}) in ${show(file)}`,
      );
    }
  }

  if (extension !== ".html") continue;
  for (const match of text.matchAll(/\s(?:href|src|poster)\s*=\s*"([^"]*)"/g)) {
    const link = match[1].split("#")[0].split("?")[0];
    if (link === "" || /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(link)) continue;

    const target = link.startsWith("/")
      ? join(siteDir, decodeURIComponent(link))
      : resolve(dirname(file), decodeURIComponent(link));
    if (!targetExists(target)) {
      problems.push(`Broken link "${match[1]}" in ${show(file)}`);
    }
  }
}

if (problems.length > 0) {
  console.error(`${problems.length} problem(s) found:`);
  for (const problem of problems) console.error(`  - ${problem}`);
  process.exit(1);
}

console.log(
  `Site check passed: ${files.length} files, no broken local links or blocked content.`,
);
