// Markdown mirrors of every page, built from the same data modules as the
// Astro pages so the HTML and Markdown versions cannot drift apart.
import {
  aboutCopy,
  accreditations,
  allResources,
  founder,
  homeCopy,
  pageCopy,
  publications,
  resources,
  services,
  site,
  videos,
} from "../data/site.js";
import { absoluteUrl, pageMetaByPath, pageMetadata } from "../data/seo.js";

export const MARKDOWN_CONTENT_TYPE = "text/markdown; charset=utf-8";

export function markdownResponse(body) {
  return new Response(body, {
    headers: {
      "Content-Type": MARKDOWN_CONTENT_TYPE,
    },
  });
}

function join(blocks) {
  return `${blocks
    .flat(Infinity)
    .filter((block) => block !== undefined && block !== null && block !== "")
    .join("\n\n")
    .trim()}\n`;
}

// Demote every ATX heading by `levels` so a page can be nested in /llms-full.txt.
export function shiftHeadings(markdown, levels = 1) {
  const prefix = "#".repeat(levels);
  return markdown.replace(/^(#{1,6}) /gm, (_, hashes) => `${prefix}${hashes} `.replace(/^#{7,}/, "######"));
}

function pageHeader(path, includeHeader = true) {
  const meta = pageMetaByPath[path];
  if (!includeHeader) return [];
  return [
    `# ${meta.title}`,
    `> ${meta.description}`,
    `Canonical URL: ${absoluteUrl(meta.path)}`,
  ];
}

function sectionHeading(copy, level = 2) {
  return [`${"#".repeat(level)} ${copy.title}`, copy.lead ?? copy.subtitle];
}

export function contactLines() {
  return [
    `- Address: ${site.address.join(", ")}`,
    `- Phone: ${site.phoneDisplay} (${site.phoneHref})`,
    `- Email: ${site.email}`,
    `- Map: ${site.mapUrl}`,
    `- Contact page and form: ${absoluteUrl("/contact/")}`,
    ...site.socials.map((social) => `- ${social.label}: ${social.href}`),
  ].join("\n");
}

export function accreditationLines() {
  return accreditations
    .map((credential) => `- ${credential.name} (${credential.issuer}, ${credential.issuerUrl})`)
    .join("\n");
}

export function serviceBlocks(level = 3) {
  return services.map((service) => [`${"#".repeat(level)} ${service.title}`, service.description]);
}

export function resourceBody(resource, level = 3) {
  const h = "#".repeat(level);
  const lines = [
    `- Category: ${resource.category}`,
    `- PDF: ${absoluteUrl(resource.url)}`,
    `- Text version: ${absoluteUrl(resource.markdownUrl)}`,
    `- Published: © ${resource.published} ${site.name}`,
  ].join("\n");

  const sections = resource.sections.map((section, index) => {
    const parts =
      resource.format === "stressors"
        ? [`${h}# Stressor ${index + 1}: ${section.heading}`, `Reaction: ${section.text}`]
        : [`${h}# ${index + 1}. ${section.heading}`, section.text];
    if (section.scale) parts.push(`Rating scale: ${section.scale}`);
    return parts;
  });

  return [
    `${h} ${resource.title}`,
    resource.summary,
    lines,
    resource.intro,
    sections,
    resource.closing,
  ];
}

export function publicationBlocks(level = 3) {
  return publications.map((publication) => [
    `${"#".repeat(level)} ${publication.title}`,
    `- Author: ${founder.name}\n- Published on: ${publication.source}\n- Read the full article: ${publication.url}`,
    publication.description,
  ]);
}

export function videoLines() {
  return videos
    .map((video) => `- [${video.title}](${video.watchUrl}) — YouTube, ${video.channel}`)
    .join("\n");
}

export function aboutBlocks(level = 2) {
  const h = "#".repeat(level);
  return [
    `${h} ${aboutCopy.consultancy.title}`,
    aboutCopy.consultancy.lead,
    aboutCopy.consultancy.paragraphs,
    `${h} ${founder.name}`,
    `${founder.jobTitle}.`,
    aboutCopy.founderParagraphs,
    `${h}# Accreditations`,
    accreditationLines(),
    `${h}# Areas of expertise`,
    founder.knowsAbout.map((topic) => `- ${topic}`).join("\n"),
    `${h}# Profiles`,
    founder.sameAs.map((href) => `- ${href}`).join("\n"),
  ];
}

const builders = {
  "/": (includeHeader) =>
    join([
      pageHeader("/", includeHeader),
      `**${site.name}**: ${site.tagline}`,
      sectionHeading(pageCopy.home.intro),
      homeCopy,
      sectionHeading(pageCopy.home.services),
      services
        .map((service) => `- [${service.title}](${absoluteUrl("/services/")}#${service.slug})`)
        .join("\n"),
      `## ${pageCopy.home.resources.title}`,
      allResources
        .map(
          (resource) =>
            `- [${resource.title}](${absoluteUrl(resource.url)}) (PDF; [text version](${absoluteUrl(resource.markdownUrl)})): ${resource.summary}`,
        )
        .join("\n"),
      sectionHeading(pageCopy.home.accreditations),
      accreditationLines(),
      "## Contact",
      contactLines(),
    ]),

  "/about/": (includeHeader) =>
    join([
      pageHeader("/about/", includeHeader),
      pageCopy.about.hero.subtitle,
      aboutBlocks(2),
      sectionHeading(pageCopy.about.videos),
      videoLines(),
    ]),

  "/services/": (includeHeader) =>
    join([
      pageHeader("/services/", includeHeader),
      pageCopy.services.hero.subtitle,
      sectionHeading(pageCopy.services.intro),
      serviceBlocks(3),
      `## ${pageCopy.services.cta.title}`,
      `${pageCopy.services.cta.text} Contact us: ${absoluteUrl("/contact/")}`,
    ]),

  "/resources/": (includeHeader) =>
    join([
      pageHeader("/resources/", includeHeader),
      pageCopy.resources.hero.subtitle,
      sectionHeading(pageCopy.resources.intro),
      resources.map((group) => [
        `## ${group.category}`,
        group.items.map((resource) => resourceBody(resource, 3)),
      ]),
    ]),

  "/publications/": (includeHeader) =>
    join([
      pageHeader("/publications/", includeHeader),
      pageCopy.publications.hero.subtitle,
      sectionHeading(pageCopy.publications.intro),
      publicationBlocks(3),
    ]),

  "/contact/": (includeHeader) =>
    join([
      pageHeader("/contact/", includeHeader),
      pageCopy.contact.hero.subtitle,
      sectionHeading(pageCopy.contact.intro),
      "## Office",
      contactLines(),
      "## Contact form",
      [
        `The form at ${absoluteUrl("/contact/")} is submitted by POST to ${site.formAction}. Fields:`,
        "",
        "- `name`: your name (optional)",
        "- `organisation`: your organisation (optional)",
        `- \`service\`: service of interest (optional; one of ${services.map((service) => `"${service.title}"`).join(", ")}, or "Something else")`,
        "- `_replyto`: your email address (required)",
        "- `message`: your message (required)",
      ].join("\n"),
    ]),
};

// `includeHeader: false` drops the page H1/description so the body can be
// nested inside /llms-full.txt.
export function buildPageMarkdown(path, { includeHeader = true } = {}) {
  const builder = builders[path];
  if (!builder) throw new Error(`No Markdown mirror for ${path}`);
  return builder(includeHeader);
}

export function buildResourceMarkdown(resource) {
  return join([
    resourceBody(resource, 1),
    `Part of the ${site.name} resource library: ${absoluteUrl("/resources/")}`,
  ]);
}

export const markdownPages = pageMetadata.map((meta) => ({
  path: meta.path,
  markdownPath: meta.markdownPath,
  label: meta.label,
}));
