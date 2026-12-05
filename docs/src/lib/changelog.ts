import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ROOT } from "./build-info";

export interface ChangelogSection {
  heading: string;
  items: string[];
}

export interface ChangelogEntry {
  version: string;
  href: string | null;
  date: string | null;
  sections: ChangelogSection[];
}

function inline(md: string): string {
  return md
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
}

/** Parses one release body into ### sections of bullet items. */
function parseBody(body: string): ChangelogSection[] {
  const sections: ChangelogSection[] = [];
  let current: ChangelogSection | null = null;
  for (const raw of body.split("\n")) {
    const line = raw.trimEnd();
    if (/^### /.test(line)) {
      current = { heading: line.slice(4).trim(), items: [] };
      sections.push(current);
      continue;
    }
    if (/^\* /.test(line)) {
      if (!current) {
        current = { heading: "", items: [] };
        sections.push(current);
      }
      current.items.push(inline(line.slice(2).trim()));
    }
  }
  return sections;
}

/** Parses the root CHANGELOG.md that release-please maintains. */
export function parseChangelog(markdown = readFileSync(join(ROOT, "CHANGELOG.md"), "utf8")): ChangelogEntry[] {
  const sections = markdown.split(/^## /m).slice(1);
  return sections.map((section) => {
    const [first, ...rest] = section.split("\n");
    const heading = first.trim();
    const link = heading.match(/^\[([^\]]+)\]\(([^)]+)\)/);
    const version = link?.[1] ?? heading.replace(/\s*\(.*$/, "").trim();
    const href = link?.[2] ?? null;
    const date = heading.match(/\((\d{4}-\d{2}-\d{2})\)/)?.[1] ?? null;
    return { version, href, date, sections: parseBody(rest.join("\n")) };
  });
}

export const changelogEntries = parseChangelog();
