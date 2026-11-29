// Serves the Markdown mirror of a page when the client prefers text/markdown
// over text/html (e.g. `Accept: text/markdown`). Browsers sending the usual
// `text/html,...` Accept header get the HTML page untouched. Paths here must
// match the `[[edge_functions]]` entries in netlify.toml.

export const MARKDOWN_ROUTES = {
  "/": "/index.md",
  "/about": "/about.md",
  "/services": "/services.md",
  "/resources": "/resources.md",
  "/publications": "/publications.md",
  "/contact": "/contact.md",
};

const MARKDOWN_TYPES = new Set(["text/markdown", "text/x-markdown"]);

export function parseAccept(header = "") {
  return header
    .split(",")
    .map((part) => {
      const [range, ...params] = part.trim().split(";");
      const [type = "", subtype = ""] = range.trim().toLowerCase().split("/");
      let q = 1;
      for (const param of params) {
        const [key, value] = param.trim().split("=");
        if (key?.trim().toLowerCase() === "q") {
          const parsed = Number.parseFloat(value);
          q = Number.isFinite(parsed) ? Math.min(Math.max(parsed, 0), 1) : 0;
        }
      }
      return { type, subtype, q };
    })
    .filter((range) => range.type && range.subtype);
}

// Quality for a concrete media type, using the most specific matching range
// (RFC 9110 §12.5.1).
function qualityFor(ranges, mediaType) {
  const [type, subtype] = mediaType.split("/");
  let best = { specificity: -1, q: 0 };
  for (const range of ranges) {
    let specificity = -1;
    if (range.type === type && range.subtype === subtype) specificity = 2;
    else if (range.type === type && range.subtype === "*") specificity = 1;
    else if (range.type === "*" && range.subtype === "*") specificity = 0;
    if (specificity < 0) continue;
    if (specificity > best.specificity || (specificity === best.specificity && range.q > best.q)) {
      best = { specificity, q: range.q };
    }
  }
  return best.q;
}

// True only when Markdown is explicitly acceptable and strictly preferred to
// HTML; ties (including `*/*`) keep serving HTML.
export function prefersMarkdown(acceptHeader) {
  if (!acceptHeader) return false;
  const ranges = parseAccept(acceptHeader);
  const explicitMarkdown = ranges.filter((range) => MARKDOWN_TYPES.has(`${range.type}/${range.subtype}`));
  if (explicitMarkdown.length === 0) return false;
  const markdownQ = Math.max(...[...MARKDOWN_TYPES].map((mediaType) => qualityFor(ranges, mediaType)));
  return markdownQ > 0 && markdownQ > qualityFor(ranges, "text/html");
}

export function markdownPathFor(pathname) {
  let path = pathname.replace(/\/index\.html$/, "/");
  if (path.length > 1) path = path.replace(/\/+$/, "");
  return MARKDOWN_ROUTES[path || "/"];
}

function withNegotiationHeaders(response, markdownPath, extraHeaders = {}) {
  const headers = new Headers(response.headers);
  const vary = headers.get("Vary");
  if (!vary || !/(^|,)\s*accept\s*(,|$)/i.test(vary)) {
    headers.set("Vary", vary ? `${vary}, Accept` : "Accept");
  }
  headers.append("Link", `<${markdownPath}>; rel="alternate"; type="text/markdown"`);
  for (const [key, value] of Object.entries(extraHeaders)) {
    if (value === null) headers.delete(key);
    else headers.set(key, value);
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default async function markdownNegotiation(request, context) {
  if (request.method !== "GET" && request.method !== "HEAD") return;

  const url = new URL(request.url);
  const markdownPath = markdownPathFor(url.pathname);
  if (!markdownPath) return;

  if (prefersMarkdown(request.headers.get("accept"))) {
    const markdown = await fetch(new URL(markdownPath, url), { method: request.method });
    if (markdown.ok) {
      // fetch() has already decoded the body, so drop encoding/length headers.
      return withNegotiationHeaders(markdown, markdownPath, {
        "Content-Encoding": null,
        "Content-Length": null,
        "Content-Type": "text/markdown; charset=utf-8",
        "Content-Location": markdownPath,
      });
    }
  }

  return withNegotiationHeaders(await context.next(), markdownPath);
}
