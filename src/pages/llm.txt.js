import { buildLlmsText } from "../utils/llms.js";
import { markdownResponse } from "../utils/markdown.js";

export function GET() {
  return markdownResponse(buildLlmsText());
}
