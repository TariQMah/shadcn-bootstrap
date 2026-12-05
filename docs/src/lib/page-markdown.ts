// "Copy page": turns the rendered docs page into Markdown in the browser. It reads the docs'
// own building blocks instead of guessing: code comes from each copy button's data-copy (the
// raw source, not the highlighted HTML), every framework tab is kept with its label, and live
// previews, toolbars and icons are left out.

const SKIP = [
  "script", "style", "template", "svg", "iframe", "button", "input", "select", "textarea",
  "[aria-hidden='true']", ".visually-hidden", ".docs-page-actions", ".docs-ai-open",
  ".docs-example-bar", ".docs-example-preview", ".docs-example-frame", ".docs-syntax-tabs",
].join(",");

const BLOCK = new Set([
  "P", "H1", "H2", "H3", "H4", "H5", "H6", "UL", "OL", "LI", "PRE", "TABLE", "DL", "BLOCKQUOTE",
  "HR", "DIV", "FIGURE", "FIGCAPTION", "SECTION", "ARTICLE", "ASIDE", "NAV", "HEADER", "FOOTER", "DETAILS", "SUMMARY",
]);

const fence = (code: string, lang = "") => {
  const ticks = "`".repeat(Math.max(3, ...[...code.matchAll(/`+/g)].map((m) => m[0].length + 1)));
  return `${ticks}${lang}\n${code.replace(/\s+$/, "")}\n${ticks}`;
};

const absolute = (href: string) => {
  try {
    return new URL(href, location.href).href;
  } catch {
    return href;
  }
};

/** Joins inline pieces; code spans that touch in the HTML (a row of <code>s) get a space. */
const join = (parts: string[]) => parts.reduce((out, p) => (out.endsWith("`") && p.startsWith("`") ? `${out} ${p}` : out + p), "");

function inline(node: Node): string {
  if (node.nodeType === Node.TEXT_NODE) return (node.textContent ?? "").replace(/\s+/g, " ");
  if (!(node instanceof HTMLElement)) return "";
  if (node.matches(SKIP)) return "";
  const kids = () => join([...node.childNodes].map(inline));
  switch (node.tagName) {
    case "CODE":
    case "KBD": {
      const text = node.textContent ?? "";
      const ticks = text.includes("`") ? "``" : "`";
      return text ? `${ticks}${text}${ticks}` : "";
    }
    case "A": {
      const text = kids().trim();
      const href = node.getAttribute("href");
      return href && text ? `[${text}](${absolute(href)})` : text;
    }
    case "STRONG":
    case "B": {
      const text = kids().trim();
      return text ? `**${text}**` : "";
    }
    case "EM":
    case "I": {
      const text = kids().trim();
      return text ? `*${text}*` : "";
    }
    case "BR":
      return "\n";
    case "IMG":
      return `![${node.getAttribute("alt") ?? ""}](${absolute(node.getAttribute("src") ?? "")})`;
    default:
      return kids();
  }
}

const clean = (text: string) => text.replace(/[ \t]+\n/g, "\n").replace(/ {2,}/g, " ").trim();

function hasBlockChild(el: Element) {
  return [...el.children].some((c) => BLOCK.has(c.tagName) || c.matches("[data-syntax-group], .docs-code, .docs-terminal"));
}

function list(el: HTMLElement, depth: number): string {
  const ordered = el.tagName === "OL";
  return [...el.children]
    .filter((li) => li.tagName === "LI")
    .map((li, i) => {
      const marker = ordered ? `${i + 1}.` : "-";
      const pad = "  ".repeat(depth);
      const text = clean([...li.childNodes].filter((n) => !(n instanceof HTMLElement && /^(UL|OL)$/.test(n.tagName))).map(inline).join(""));
      const nested = [...li.children].filter((c) => /^(UL|OL)$/.test(c.tagName)).map((c) => list(c as HTMLElement, depth + 1));
      return [`${pad}${marker} ${text}`, ...nested].join("\n");
    })
    .join("\n");
}

function table(el: HTMLTableElement): string {
  const rows = [...el.rows].map((r) => [...r.cells].map((c) => clean(inline(c)).replace(/\|/g, "\\|").replace(/\n/g, " ")));
  if (!rows.length) return "";
  const width = Math.max(...rows.map((r) => r.length));
  const line = (r: string[]) => `| ${Array.from({ length: width }, (_, i) => r[i] ?? "").join(" | ")} |`;
  return [line(rows[0]), `| ${Array(width).fill("---").join(" | ")} |`, ...rows.slice(1).map(line)].join("\n");
}

function blocks(node: Node): string[] {
  if (node.nodeType === Node.TEXT_NODE) {
    const text = clean(node.textContent ?? "");
    return text ? [text] : [];
  }
  if (!(node instanceof HTMLElement) || node.matches(SKIP)) return [];
  const el = node;
  const children = () => {
    // Runs of inline nodes between blocks become one paragraph.
    const out: string[] = [];
    let run = "";
    const flush = () => {
      const text = clean(run);
      if (text) out.push(text);
      run = "";
    };
    for (const child of el.childNodes) {
      if (child instanceof HTMLElement && (BLOCK.has(child.tagName) || child.matches("[data-syntax-group], .docs-code, .docs-terminal"))) {
        flush();
        out.push(...blocks(child));
      } else run = join([run, inline(child)]);
    }
    flush();
    return out;
  };

  // Docs components first.
  if (el.matches(".docs-code")) {
    const code = el.querySelector<HTMLElement>(".docs-copy")?.dataset.copy ?? el.querySelector("pre")?.textContent ?? "";
    const label = el.querySelector(".docs-code-label")?.textContent?.trim();
    return [...(label ? [`${label}:`] : []), fence(code, el.dataset.lang ?? "")];
  }
  if (el.matches(".docs-terminal")) {
    const command = el.querySelector<HTMLElement>(".docs-copy")?.dataset.copy ?? "";
    const output = el.querySelector(".docs-terminal-output")?.textContent?.trim();
    return [fence(command, "bash"), ...(output ? ["Output:", fence(output, "text")] : [])];
  }
  if (el.matches("[data-syntax-group]")) {
    return [...el.querySelectorAll<HTMLElement>(":scope > [data-syntax-panel]")].flatMap((panel) => {
      const label = el.querySelector(`[data-syntax-tab="${panel.dataset.syntaxPanel}"]`)?.textContent?.trim();
      const body = [...panel.childNodes].flatMap(blocks);
      return body.length ? [...(label ? [`**${label}**`] : []), ...body] : [];
    });
  }

  switch (el.tagName) {
    case "H1": case "H2": case "H3": case "H4": case "H5": case "H6": {
      const text = clean(inline(el));
      return text ? [`${"#".repeat(Number(el.tagName[1]))} ${text}`] : [];
    }
    case "P":
    case "FIGCAPTION":
    case "SUMMARY": {
      if (hasBlockChild(el)) return children();
      const text = clean(inline(el));
      return text ? [text] : [];
    }
    case "UL":
    case "OL":
      return [list(el, 0)];
    case "PRE":
      return [fence(el.textContent ?? "")];
    case "TABLE":
      return [table(el as HTMLTableElement)];
    case "HR":
      return ["---"];
    case "DL": {
      const items: string[] = [];
      for (const child of el.children) {
        if (child.tagName === "DT") items.push(`- **${clean(inline(child))}**`);
        else if (child.tagName === "DD") items[items.length - 1] = `${items.at(-1) ?? "-"}: ${clean(inline(child))}`;
      }
      return items.length ? [items.join("\n")] : [];
    }
    case "BLOCKQUOTE":
      return children().map((b) => b.replace(/^/gm, "> "));
  }
  if (el.matches(".alert")) {
    return [children().join("\n\n").replace(/^/gm, "> ")];
  }
  return children();
}

/** The current docs page as Markdown: title, lead, source URL and content. */
export function pageMarkdown(doc: Document = document): string {
  const header = doc.querySelector(".docs-page-header");
  const title = clean(header?.querySelector("h1")?.textContent ?? doc.title);
  const lead = clean(header?.querySelector(".docs-lead")?.textContent ?? "");
  const content = doc.querySelector(".docs-content");
  const url = new URL(location.pathname, location.origin).href;
  return [
    `# ${title}`,
    ...(lead ? [lead] : []),
    `Source: ${url}`,
    ...(content ? [...content.childNodes].flatMap(blocks) : []),
  ].join("\n\n") + "\n";
}
