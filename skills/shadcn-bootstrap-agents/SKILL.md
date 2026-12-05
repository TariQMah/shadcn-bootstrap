---
name: shadcn-bootstrap-agents
description: Configure the AI coding agents in a project that uses shadcn-bootstrap, an unofficial community port of shadcn/ui for Bootstrap 6, so they write correct code for it. Covers finding the project's framework and file paths, installing the shadcn-bootstrap and Bootstrap agent skills, writing a shadcn-bootstrap section in AGENTS.md (Bootstrap 6 class names instead of Tailwind, components in components/ui, data-bs-* behavior instead of Radix state, tokens and light-dark(), data-bs-theme dark mode, pinned versions), pointing Claude Code (CLAUDE.md), Cursor (.cursor/rules), GitHub Copilot (.github/copilot-instructions.md) and Codex at it, and checking the agents follow it. Use when setting up AGENTS.md, CLAUDE.md, Cursor rules or Copilot instructions for a shadcn-bootstrap project, when an agent keeps writing Tailwind classes, Radix imports or Bootstrap 5 classes, or when onboarding a team's agents to shadcn-bootstrap.
guide: /docs/ai/
---

# Configure a project's AI agents for shadcn-bootstrap

shadcn-bootstrap is an unofficial community port of shadcn/ui for Bootstrap 6. Coding agents know shadcn/ui (Tailwind and Radix) and Bootstrap 5 far better than either, so left alone they write `className="flex gap-2"`, `import * as Dialog from "@radix-ui/react-dialog"` or `class="btn btn-primary"`, none of which work here. This skill gives them the project's rules once, in a file every agent reads.

Set up shadcn-bootstrap itself first (`shadcn-bootstrap-install` or the framework skill). This skill only configures agents.

## Workflow

- [ ] Step 1: Find the project's framework and paths
- [ ] Step 2: Install the agent skills
- [ ] Step 3: Write the AGENTS.md section
- [ ] Step 4: Point each agent at AGENTS.md
- [ ] Step 5: Give agents a way to check their work
- [ ] Step 6: Verify the agents follow it

---

## Step 1: Find the project's framework and paths

The rules must name real paths, so read them from the project instead of guessing:

| What | Where to look |
| --- | --- |
| Framework | `package.json` dependencies: `next`, `react` (Vite), `vue` or `nuxt`, `@angular/core`; none means plain HTML |
| Components folder | `components/ui/` (Next.js), `src/components/ui/` (React, Vue), `src/app/ui/` (Angular), or `components.json` |
| CSS entry | The file importing `bootstrap/dist/css/bootstrap.css` and `shadcn-bootstrap` (or `angular.json` `styles`, or the `<link>` tags) |
| Bootstrap's JavaScript | The client-only import of `bootstrap` (a client component, a Nuxt client plugin, `afterNextRender`, or a `type="module"` script) |
| Token overrides | The CSS that sets `--primary`, `--radius`… after shadcn-bootstrap, if any |
| Versions | `npm ls bootstrap shadcn-bootstrap` |
| Checks | `package.json` scripts: build, lint, type-check |

---

## Step 2: Install the agent skills

Install shadcn-bootstrap's skills and Bootstrap's own (shadcn-bootstrap runs on stock Bootstrap 6, so its skills apply too):

```sh
npx skills add achingachris/shadcn-bootstrap
npx skills add twbs/bootstrap
```

If the Skills CLI writes the skills into the project, commit them so every teammate's agent gets the same ones.

---

## Step 3: Write the AGENTS.md section

`AGENTS.md` at the project root is read by Codex, Cursor, GitHub Copilot's coding agent and others, and Claude Code can import it (Step 4). Keep the rules there, once.

If `AGENTS.md` exists, add this as a new section and leave the rest alone. Otherwise create it. Replace every `<…>` with what Step 1 found, and drop lines that don't apply (no components folder in a plain HTML project, no token file if there are no overrides).

```md
## UI: shadcn-bootstrap

This project uses shadcn-bootstrap (an unofficial community port of shadcn/ui) on Bootstrap 6, which is in alpha. It does not use Tailwind CSS or Radix UI.

- Components live in `<components folder>` and are ours to edit. Use them like shadcn/ui: `<Button variant="outline">`, `<Card>`, `<DialogTrigger>`. Add a new one from `node_modules/shadcn-bootstrap/dist/registry/<name>/`, never from ui.shadcn.com.
- Styling is Bootstrap 6 classes plus shadcn-bootstrap's CSS. Never write Tailwind classes (`flex`, `space-y-4`, `text-muted-foreground`).
- Bootstrap 6 renamed many Bootstrap 5 classes: `.btn-primary` is `.btn-solid.theme-primary`, `.form-check` is `.check`, `.form-select` is `select.form-control`, `.modal` is `<dialog class="dialog">`, `.dropdown` is `.menu`, `.text-muted` is `.fg-3`. Before using a class, confirm it exists in `node_modules/bootstrap/dist/css/bootstrap.css`.
- Responsive utilities use a prefix: `md:d-flex`, `md:col-6`, not `d-md-flex`.
- Spacing steps differ from Tailwind's: `gap-3` is 0.5rem, `gap-5` is 1rem.
- Behavior comes from Bootstrap's JavaScript through `data-bs-*` attributes. It is loaded once, on the client, in `<file>`. Overlays have no `open` prop: to open one from code, give it an `id` and call `Dialog.getOrCreateInstance("#id").show()` from `bootstrap`.
- Colors and radius are shadcn tokens (`--primary`, `--muted-foreground`, `--radius`) overridden in `<token file>`. Colors are `light-dark(light, dark)`. Don't hard-code colors; use a token or a Bootstrap utility (`fg-3`, `bg-2`).
- Dark mode is `data-bs-theme="dark"` on `<html>`, not a `.dark` class.
- `bootstrap` and `shadcn-bootstrap` are pinned to exact versions. Don't change them unless asked to upgrade.
- Docs: https://shadcn-bootstrap.vercel.app/docs/ (every page has "Copy page" for Markdown).
```

Keep it short: agents follow a dozen precise rules better than a long guide. Link to the docs and skills for the rest.

---

## Step 4: Point each agent at AGENTS.md

Add a pointer for each agent the team uses, not a second copy of the rules: copies drift.

- **Claude Code** reads `CLAUDE.md`. Create it (or add to it) with a line that imports the rules:

  ```md
  @AGENTS.md
  ```

- **Cursor** reads `AGENTS.md` at the root. To apply the rules only to UI files, add `.cursor/rules/shadcn-bootstrap.mdc` instead:

  ```md
  ---
  description: shadcn-bootstrap and Bootstrap 6 rules for UI code
  globs: "**/*.{tsx,jsx,vue,html,css}"
  alwaysApply: false
  ---
  Follow the "UI: shadcn-bootstrap" section of AGENTS.md.
  ```

- **GitHub Copilot** reads `.github/copilot-instructions.md`. Add a line pointing at the section: `Follow the "UI: shadcn-bootstrap" section of AGENTS.md for UI code.` Copilot's coding agent also reads `AGENTS.md` itself.
- **Codex** reads `AGENTS.md` directly; nothing to add.
- **Any other agent**: if it doesn't read `AGENTS.md`, point its own instructions file at it the same way.

---

## Step 5: Give agents a way to check their work

Add the project's real commands to `AGENTS.md`, so an agent runs them before calling a change done:

```md
## Checks

- `<build command>` and `<type-check command>` pass.
- Every new class exists: `grep -cE '\.<class>[ ,{.:]' node_modules/bootstrap/dist/css/bootstrap.css` (escape the colon of prefixed classes: `md\\:d-flex`).
- No Tailwind or Radix: `grep -rnE '@radix-ui|tailwind-merge|class-variance-authority' <src folder>` finds nothing.
```

---

## Step 6: Verify the agents follow it

Start a new session of each agent (rules load at session start) and ask for something that tempts it toward Tailwind, Radix or Bootstrap 5:

1. "Add a confirmation dialog before deleting an item." Expect the project's `AlertDialog` from the components folder, `data-bs-*` triggers, and no `@radix-ui` import or `open` state.
2. "Make the helper text under the email field muted and smaller." Expect `fg-3` and `text-sm`, not `text-muted-foreground` or `text-muted`.
3. "Stack these cards on mobile and put them side by side from medium screens." Expect `md:col-*` or `md:d-flex`, not `md:flex` or `col-md-*`.

If an agent gets one wrong, check that it loaded the file (Claude Code's `/memory` lists what it read), then make the rule it broke more explicit, with the wrong and right class side by side.
