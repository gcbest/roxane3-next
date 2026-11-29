import { buildPageMarkdown, markdownResponse } from "../utils/markdown.js";

export function GET() {
  return markdownResponse(buildPageMarkdown("/publications/"));
}
