import { aboutCopy, founder, homeCopy, publications, resources, services, site } from "../data/site.js";
import { absoluteUrl, pageMetadata, SITE_URL } from "../data/seo.js";
import { accreditationLines, buildPageMarkdown, contactLines, shiftHeadings, videoLines } from "./markdown.js";

function finish(lines) {
  return `${lines.join("\n").replace(/\n{3,}/g, "\n\n").trim()}\n`;
}

// /llms.txt — concise index following the llmstxt.org format.
export function buildLlmsText() {
  return finish([
    `# ${site.name}`,
    "",
    `> ${site.description} Founded by ${founder.name}, a Chartered Psychologist and HCPC-registered psychologist based in Kingston-Upon-Hull, United Kingdom.`,
    "",
    site.tagline,
    "",
    homeCopy[0],
    "",
    `- Canonical site: ${SITE_URL}/`,
    `- Complete site content in one file: ${absoluteUrl("/llms-full.txt")}`,
    `- Every page is also available as Markdown (append \`.md\` as listed below, or request the page with \`Accept: text/markdown\`).`,
    "",
    "## Founder",
    "",
    `${founder.name}: ${founder.jobTitle}. ${aboutCopy.founderParagraphs[0]}`,
    "",
    "Accreditations:",
    "",
    accreditationLines(),
    "",
    "## Pages",
    "",
    ...pageMetadata.map(
      (page) =>
        `- [${page.label}](${absoluteUrl(page.path)}): ${page.summary} Markdown: ${absoluteUrl(page.markdownPath)}`,
    ),
    "",
    "## Services",
    "",
    ...services.map(
      (service) =>
        `- [${service.title}](${absoluteUrl("/services/")}#${service.slug}): ${service.description}`,
    ),
    "",
    "## Resources",
    "",
    ...resources.flatMap((group) => [
      `### ${group.category}`,
      "",
      ...group.items.map(
        (resource) =>
          `- [${resource.title}](${absoluteUrl(resource.markdownUrl)}): ${resource.summary} PDF: ${absoluteUrl(resource.url)}`,
      ),
      "",
    ]),
    "## Publications",
    "",
    ...publications.map(
      (publication) => `- [${publication.title}](${publication.url}): ${publication.source} article by ${founder.name}.`,
    ),
    "",
    "## Videos",
    "",
    videoLines(),
    "",
    "## Contact",
    "",
    contactLines(),
    "",
    "## Optional",
    "",
    `- [Full site content](${absoluteUrl("/llms-full.txt")}): every page, service, guide, and publication abstract in one Markdown file.`,
    `- [Sitemap](${absoluteUrl("/sitemap.xml")}): all crawlable URLs.`,
    `- [Compatibility alias](${absoluteUrl("/llm.txt")}): identical copy of this file.`,
  ]);
}

// /llms-full.txt — complete, self-contained Markdown dump of the site, made
// from the same per-page builders as the .md mirrors.
export function buildLlmsFullText() {
  return finish([
    `# ${site.name}: complete site content`,
    "",
    `> ${site.description}`,
    "",
    site.tagline,
    "",
    `Canonical site: ${SITE_URL}/. Concise index: ${absoluteUrl("/llms.txt")}. This file contains the full text of every page; each section below is also available on its own as Markdown.`,
    "",
    ...pageMetadata.flatMap((page) => [
      `## ${page.label}`,
      "",
      `Page: ${absoluteUrl(page.path)} | Markdown: ${absoluteUrl(page.markdownPath)}`,
      "",
      shiftHeadings(buildPageMarkdown(page.path, { includeHeader: false }), 1).trim(),
      "",
    ]),
  ]);
}
