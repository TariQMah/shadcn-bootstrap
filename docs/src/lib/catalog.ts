// Component data for the docs: the 66-entry catalog plus manifests/examples for built ones.
import catalogJson from "../../../registry/catalog.json";

export interface CatalogEntry {
  name: string;
  title: string;
  tier: 1 | 2 | 3 | 4;
  batch: number | null;
  status: "built" | "in-progress" | "planned";
  release: string;
  bootstrap: string;
  approach: string;
}

export interface Manifest {
  name: string;
  title: string;
  description: string;
  tier: number;
  bootstrap: { classes: string[]; js?: boolean };
  files: { path: string; type: "css" | "example" | "react" | "vue" | "angular" }[];
  registryDependencies: string[];
  cssVars: string[];
  variants?: { name: string; classes: string }[];
}

export interface ExampleSection {
  title: string;
  slug: string;
  code: string;
}

export const catalog = catalogJson as unknown as { tiers: Record<string, string>; source: string; components: CatalogEntry[] };

const manifestModules = import.meta.glob<Manifest>("../../../registry/*/*.json", { eager: true, import: "default" });
const exampleModules = import.meta.glob<string>("../../../registry/*/*.example.html", { eager: true, query: "?raw", import: "default" });

const byFolder = <T,>(mods: Record<string, T>) =>
  new Map(Object.entries(mods).map(([path, mod]) => [path.split("/").at(-2)!, mod]));

const manifests = byFolder(manifestModules);
const examples = byFolder(exampleModules);

export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export function getManifest(name: string): Manifest | undefined {
  return manifests.get(name);
}

/** Splits an example.html file on `<!-- example: Title -->` markers. */
export function getExamples(name: string): ExampleSection[] {
  const raw = examples.get(name);
  if (!raw) return [];
  const parts = raw.split(/<!--\s*example:\s*(.+?)\s*-->/);
  const sections: ExampleSection[] = [];
  const taken = new Set(PAGE_SECTION_IDS);
  for (let i = 1; i < parts.length; i += 2) {
    // An example titled like a page section ("Variants") would duplicate that section's id.
    let slug = slugify(parts[i]);
    while (taken.has(slug)) slug = `${slug}-example`;
    taken.add(slug);
    sections.push({ title: parts[i], slug, code: parts[i + 1].trim() });
  }
  return sections;
}

/** Ids of the fixed sections on every component page (see pages/docs/components/[slug].astro). */
const PAGE_SECTION_IDS = ["installation", "variants", "examples", "source", "css", "css-variables"];

export const components = [...catalog.components].sort((a, b) => a.title.localeCompare(b.title));
export const builtComponents = components.filter((c) => c.status === "built");

/** a <= b for plain x.y.z versions ("1.x" and the like never count as reached). */
function versionAtMost(a: string, b: string): boolean {
  const pa = a.split(".").map(Number), pb = b.split(".").map(Number);
  if (pa.length !== 3 || pa.some(Number.isNaN)) return false;
  for (let i = 0; i < 3; i++) if (pa[i] !== pb[i]) return pa[i] < pb[i];
  return true;
}

/** Built and in a published release (its catalog `release` is at most the package version). */
export const isReleased = (c: CatalogEntry, version: string) => c.status === "built" && versionAtMost(c.release, version);
export const tierLabel = (tier: number) => `Tier ${tier}: ${catalog.tiers[String(tier)]}`;
