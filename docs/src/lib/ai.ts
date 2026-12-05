// "Open in" links for AI assistants and the prompts they get. Used at build time by
// PageActions and the AI prompt tab, and in the browser by lib/client.ts.

export interface AiProvider {
  id: string;
  name: string;
  /** Link that opens a new chat with `prompt` filled in. */
  href: (prompt: string) => string;
  /**
   * The assistant has no documented way to pre-fill a prompt from a link: the docs copy the
   * prompt to the clipboard when the link is clicked, for the reader to paste.
   */
  copiesPrompt?: boolean;
}

const q = encodeURIComponent;

export const AI_PROVIDERS: AiProvider[] = [
  { id: "claude", name: "Claude", href: (p) => `https://claude.ai/new?q=${q(p)}` },
  { id: "chatgpt", name: "ChatGPT", href: (p) => `https://chatgpt.com/?q=${q(p)}` },
  { id: "gemini", name: "Gemini", href: () => "https://gemini.google.com/app", copiesPrompt: true },
  { id: "perplexity", name: "Perplexity", href: (p) => `https://www.perplexity.ai/search/new?q=${q(p)}` },
  { id: "grok", name: "Grok", href: (p) => `https://grok.com/?q=${q(p)}` },
];

/** What "Open in …" asks about a docs page. */
export const pagePrompt = (url: string) =>
  `I'm reading the shadcn-bootstrap documentation (an unofficial community port of shadcn/ui for Bootstrap 6): ${url}\n\nRead that page, then help me with it: explain how it works, show examples for my framework (React, Next.js, Vue, Angular or plain HTML) and help me debug my code against it.`;

interface ComponentPromptInput {
  /** Catalog name, e.g. "alert-dialog". */
  name: string;
  title: string;
  /** Absolute URL of the component's docs page. */
  url: string;
  /** Absolute URL of the installation guide. */
  installUrl: string;
  /** First npm version that ships the component. */
  release: string;
  /** Registry dependencies, transitively, dependencies first. */
  deps: string[];
  /** Release the CLI is planned for. */
  cliVersion: string;
  /** GitHub "owner/repo" for the agent skills. */
  repo: string;
}

/** The "AI prompt" installation tab on a component page: everything an agent needs to add it. */
export function componentPrompt(c: ComponentPromptInput): string {
  const all = [...c.deps, c.name];
  const list = (names: string[]) => names.map((n) => `\`${n}\``).join(", ");
  return [
    `Add the ${c.title} component from shadcn-bootstrap (an unofficial community port of shadcn/ui for Bootstrap 6) to my project. Docs: ${c.url}`,
    "",
    `1. Work out my framework (React, Next.js, Vue, Angular or plain HTML). If shadcn-bootstrap and Bootstrap 6 are not set up yet, follow ${c.installUrl} first.`,
    `2. ${c.title} ships in shadcn-bootstrap ${c.release}. If node_modules/shadcn-bootstrap/dist/registry/${c.name} is missing from my installed version, upgrade the package, or copy the files from the Source and CSS sections of the docs page.`,
    `3. Copy ${c.deps.length ? `${list(all)} (${c.title} and its dependencies, in that order)` : list(all)} from node_modules/shadcn-bootstrap/dist/registry/<name>/: the source for my framework into my UI components folder (components/ui in React and Next.js, src/components/ui/<name> in Vue, src/app/ui in Angular) and <name>.css into my component styles. Plain HTML projects need only the CSS. React and Vue components import \`cn\` from \`@/lib/utils\`; copy dist/registry/lib/utils.ts there if it is missing.`,
    "4. Load each CSS file after Bootstrap 6, tokens.css and bridge.css, and make sure Bootstrap's JavaScript loads on the client (it drives the data-bs-* behavior).",
    `5. Use it once on a page, following the examples in the docs, and check it in light and dark mode.`,
    "",
    `The \`npx shadcn-bootstrap add ${c.name}\` CLI (planned for ${c.cliVersion}) will do steps 2 and 3 for you; until it ships, copy by hand. If you support agent skills, \`npx skills add ${c.repo}\` installs the shadcn-bootstrap-components skill, which covers these steps.`,
  ].join("\n");
}
