import assert from "node:assert/strict";
import { readdir, readFile, stat } from "node:fs/promises";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { allResources } from "../src/data/site.js";
import { pageMetadata } from "../src/data/seo.js";
import {
  markdownPathFor,
  prefersMarkdown,
} from "../netlify/edge-functions/markdown-negotiation.js";

const root = fileURLToPath(new URL("..", import.meta.url));
const dist = join(root, "dist");

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map((entry) => (entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)])),
  );
  return files.flat();
}

// 1. Zero initial third-party iframes on embed pages.
for (const page of ["about", "contact"]) {
  const html = await readFile(join(dist, page, "index.html"), "utf8");

  assert.doesNotMatch(html, /<iframe\b/, `${page} must not load third-party iframes initially`);
  assert.match(html, /data-deferred-embed/, `${page} must provide a click-to-load embed facade`);
}

// 2. AI-readable text files and Markdown mirrors exist and are non-empty.
const textFiles = [
  "llms.txt",
  "llm.txt",
  "llms-full.txt",
  ...pageMetadata.map((page) => page.markdownPath.slice(1)),
  ...allResources.map((resource) => resource.markdownUrl.slice(1)),
];

for (const file of textFiles) {
  const info = await stat(join(dist, file)).catch(() => null);
  assert.ok(info?.isFile(), `dist/${file} must exist`);
  assert.ok(info.size > 0, `dist/${file} must not be empty`);
}

// Every Markdown/text file must get a text/markdown Content-Type on Netlify.
const netlifyToml = await readFile(join(root, "netlify.toml"), "utf8");
for (const file of textFiles) {
  assert.ok(
    netlifyToml.includes(`for = "/${file}"`),
    `netlify.toml must set a text/markdown Content-Type for /${file}`,
  );
}

// Every page must advertise its Markdown mirror, and the negotiation route map
// must agree with the page metadata.
for (const page of pageMetadata) {
  const htmlFile = page.path === "/" ? "index.html" : join(page.path.slice(1), "index.html");
  const html = await readFile(join(dist, htmlFile), "utf8");
  assert.match(
    html,
    new RegExp(`<link rel="alternate" type="text/markdown" href="${page.markdownPath}"`),
    `${page.path} must link its Markdown mirror`,
  );
  assert.equal(markdownPathFor(page.path), page.markdownPath, `edge route for ${page.path}`);
  assert.equal(markdownPathFor(page.path.replace(/\/$/, "") || "/"), page.markdownPath);
  if (page.path !== "/") {
    assert.ok(netlifyToml.includes(`path = "${page.path}"`), `netlify.toml edge path ${page.path}`);
    assert.ok(netlifyToml.includes(`path = "${page.path.slice(0, -1)}"`), `netlify.toml edge path ${page.path.slice(0, -1)}`);
  }
}

// 3. Content negotiation prefers HTML unless Markdown is strictly preferred.
const negotiationCases = [
  ["text/markdown", true],
  ["text/markdown, text/html;q=0.9", true],
  ["text/markdown;q=0.5, text/markdown;q=0.9, text/html;q=0.8", true],
  ["text/plain;q=0.5, text/markdown", true],
  ["text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,*/*;q=0.8", false],
  ["text/html, text/markdown", false],
  ["text/markdown;q=0, */*", false],
  ["*/*", false],
  ["", false],
];
for (const [accept, expected] of negotiationCases) {
  assert.equal(prefersMarkdown(accept), expected, `Accept: ${accept || "(empty)"}`);
}

// 4. JSON-LD parses on every page; 5. no legacy OSHwiki links anywhere.
const files = await walk(dist);
let htmlPages = 0;

for (const file of files) {
  const name = relative(dist, file);

  if (/\.(html|md|txt|xml|js|json)$/.test(file)) {
    const content = await readFile(file, "utf8");
    assert.doesNotMatch(content, /https?:\/\/(www\.)?oshwiki\.eu/, `${name} must not link to legacy oshwiki.eu URLs`);
  }

  if (!file.endsWith(".html")) continue;
  htmlPages += 1;

  const html = await readFile(file, "utf8");
  const blocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  assert.ok(blocks.length > 0, `${name} must include JSON-LD`);

  for (const [, json] of blocks) {
    let data;
    assert.doesNotThrow(() => {
      data = JSON.parse(json);
    }, `${name} JSON-LD must be valid JSON`);
    assert.equal(data["@context"], "https://schema.org", `${name} JSON-LD @context`);
    assert.ok(Array.isArray(data["@graph"]) && data["@graph"].length > 0, `${name} JSON-LD @graph`);
    for (const node of data["@graph"]) {
      if (node["@type"] === "VideoObject") {
        assert.ok(typeof node.uploadDate === "string" && node.uploadDate.length > 0, `${name} VideoObject must include uploadDate`);
      }
    }
  }
}

assert.ok(htmlPages >= pageMetadata.length, "expected every page to be built");

console.log(
  `Markup checks passed: ${htmlPages} HTML pages, ${textFiles.length} Markdown/text files, ${negotiationCases.length} negotiation cases.`,
);
