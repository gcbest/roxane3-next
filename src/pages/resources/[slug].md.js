import { allResources } from "../../data/site.js";
import { buildResourceMarkdown, markdownResponse } from "../../utils/markdown.js";

export function getStaticPaths() {
  return allResources.map((resource) => ({
    params: { slug: resource.slug },
    props: { resource },
  }));
}

export function GET({ props }) {
  return markdownResponse(buildResourceMarkdown(props.resource));
}
