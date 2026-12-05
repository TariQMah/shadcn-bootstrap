// Each agent skill's SKILL.md, served as is at /skills/<name>/SKILL.md, so readers can
// download it from its docs page and agents can fetch it by URL.
import type { APIRoute, GetStaticPaths } from "astro";
import { skills } from "../../../lib/skills";

export const getStaticPaths = (() => skills.map((s) => ({ params: { name: s.name }, props: { source: s.source } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) =>
  new Response(props.source as string, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
