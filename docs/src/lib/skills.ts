// Agent skills from the repo's skills/<name>/SKILL.md files, for the AI page. The table reads
// each skill's own frontmatter (name, description, guide), so the docs can't drift from it.
import pkg from "../../../package.json";

export interface Skill {
  name: string;
  description: string;
  guide: string;
  /** The skill's folder on GitHub (default branch). */
  url: string;
  /** The skill's page on this site. */
  page: string;
  /** The SKILL.md file as served by this site, for download and for agents to fetch. */
  file: string;
  /** The whole SKILL.md, frontmatter included. */
  source: string;
}

/** The Skills CLI command that installs one skill, or all of them. */
export const installCommand = (name?: string) => `npx skills add ${REPO}${name ? ` --skill ${name}` : ""}`;

/** "achingachris/shadcn-bootstrap", from package.json's repository URL. */
export const REPO = pkg.repository.url.replace(/^git\+/, "").replace(/^https:\/\/github\.com\//, "").replace(/\.git$/, "");

const files = import.meta.glob<string>("../../../skills/*/SKILL.md", { eager: true, query: "?raw", import: "default" });

function frontmatter(md: string): Record<string, string> {
  const block = md.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
  const out: Record<string, string> = {};
  for (const line of block.split("\n")) {
    const m = line.match(/^([\w-]+):\s*(.*)$/);
    if (m) out[m[1]] = m[2].replace(/^["']|["']$/g, "").trim();
  }
  return out;
}

/** In the docs' framework order: install, React, Next.js, Vue, Angular, then the rest (contributor skill last). */
const ORDER = ["install", "react", "next", "vue", "angular", "components", "theming", "from-shadcn", "from-bootstrap5", "upgrade", "agents", "component"];
const rank = (name: string) => {
  const i = ORDER.indexOf(name.replace(/^shadcn-bootstrap-/, ""));
  return i === -1 ? ORDER.length : i;
};

export const skills: Skill[] = Object.values(files)
  .map((md) => {
    const fm = frontmatter(md);
    return {
      name: fm.name,
      description: fm.description,
      guide: fm.guide,
      url: `https://github.com/${REPO}/tree/HEAD/skills/${fm.name}`,
      page: `/docs/ai/${fm.name}/`,
      file: `/skills/${fm.name}/SKILL.md`,
      source: md,
    };
  })
  .filter((s) => s.name && s.description)
  .sort((a, b) => rank(a.name) - rank(b.name) || a.name.localeCompare(b.name));
