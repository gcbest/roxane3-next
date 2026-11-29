import { absoluteUrl } from "../data/seo.js";

export function GET() {
  const body = [
    "User-agent: *",
    "Allow: /",
    "",
    `Sitemap: ${absoluteUrl("/sitemap.xml")}`,
    `# AI-readable site guide: ${absoluteUrl("/llms.txt")}`,
    `# Full site content as Markdown: ${absoluteUrl("/llms-full.txt")}`,
    "# Each page is also available as Markdown (e.g. /about.md) or via Accept: text/markdown.",
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
