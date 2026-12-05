---
name: shadcn-bootstrap-component
description: Change or review a component in the shadcn-bootstrap repository, an unofficial community port of shadcn/ui for Bootstrap 6. All 66 catalog components are already built. Covers confirming what Bootstrap 6 already ships (including Alpha 2 pieces such as combobox-control and dialog-2xl) before writing anything new, the @layer custom SCSS partial (Bootstrap --bs-* tokens first, properties second), React, Vue and Angular sources that render identical classes, the registry manifest and example.html, catalog release targets, teaching the docs converter (COMPONENTS and RULES in docs/src/lib/frameworks.ts) the markup, and the build, lint, docs, type and browser checks. Use when fixing or extending a registry component, aligning with a Bootstrap 6 alpha, updating frameworks.ts, or reviewing a component pull request here. Not for using components in an app (shadcn-bootstrap-components).
guide: /docs/
---

# Contribute a component to shadcn-bootstrap

shadcn-bootstrap is an unofficial community port of shadcn/ui for Bootstrap 6 (`6.0.0-alpha.2`). All 66 catalog components are built. A component here is: one SCSS partial that restyles Bootstrap 6 markup, thin React, Vue and Angular sources that map shadcn's props to those Bootstrap classes, a registry manifest, and reference markup the docs turn into four framework tabs. Behavior always comes from Bootstrap's JavaScript (`data-bs-*`), never from the components. Most work now is fixing, extending or restyling an existing entry, or catching up when Bootstrap's alpha changes names.

Read `AGENTS.md` at the repo root first. This skill follows its "Adding a component" section step by step; when they differ, `AGENTS.md` wins. Use `button`, `card`, `switch` (tier 1) and `dialog`, `tabs`, `combobox` (tier 2) as models.

## Workflow

- [ ] Step 1: Find what Bootstrap 6 already ships
- [ ] Step 2: Write the SCSS partial
- [ ] Step 3: Write the React, Vue and Angular sources
- [ ] Step 4: Add the manifest, example markup and catalog status
- [ ] Step 5: Teach the docs converter the markup
- [ ] Step 6: Build, lint and build the docs
- [ ] Step 7: Type-check the sources
- [ ] Step 8: Check the page in the browser

---

## Step 1: Find what Bootstrap 6 already ships

Before creating anything new, confirm whether Bootstrap 6 has the component or a base for it, and build on that. Write a custom class only when Bootstrap has nothing.

```sh
ls node_modules/bootstrap/scss node_modules/bootstrap/scss/{forms,buttons,content,helpers}
ls node_modules/bootstrap/js/src
grep -rln "otp\|stepper\|chip\|combobox-control\|dialog-2xl" node_modules/bootstrap/scss node_modules/bootstrap/js/src
grep -oE -- '--bs-dialog-[a-z0-9-]+' node_modules/bootstrap/dist/css/bootstrap.css | sort -u
grep -E '^\s*\.(dialog|combobox)-[a-z-]+ ?[,{]' node_modules/bootstrap/dist/css/bootstrap.css
```

- Read the base's partial (`node_modules/bootstrap/scss/_<name>.scss` or a subfolder) for its classes and token map, and its plugin in `js/src/<name>.ts` for the `data-bs-*` API and events. Re-check after every Bootstrap alpha pin (Alpha 2 added `.combobox-control` and `.dialog-2xl`, and dropped the combobox chip input).
- Use the **prefixed** names from `dist/css/bootstrap.css` (`--bs-dialog-padding`). The Sass sources write them unprefixed; shadcn-bootstrap loads Bootstrap's dist CSS, where PostCSS adds `--bs-`.
- Many Bootstrap 5 names are gone: `.form-check` is `.check`/`.radio`, `.form-switch` is `.switch`, `.form-select` is `select.form-control`, `.modal` is `.dialog`, `.offcanvas` is `.drawer`, `.dropdown` is `.menu`, `.text-body-secondary` is `.fg-3`. Variants are classes plus a theme (`.btn.btn-solid.theme-primary`); responsive utilities use a prefix (`md:d-flex`).
- Record what you found in the catalog entry's `bootstrap` field (for example "`.dialog`" or "custom `.kbd`"); its `approach` field says how the shadcn look is reached.

---

## Step 2: Write the SCSS partial

Create `packages/css/scss/components/_<name>.scss`:

```scss
// Widget: shadcn's widget on Bootstrap 6's .widget.
//
//   <div class="widget">…</div>
@use "../mixins" as *;

@layer custom {
  .widget {
    // 1. Bootstrap's own tokens first, pointed at shadcn tokens
    --bs-widget-bg: var(--card);
    --bs-widget-color: var(--card-foreground);
    --bs-widget-border-radius: var(--bs-radius-6);

    // 2. Properties second, only what tokens can't express
    box-shadow: $shadow-xs;

    &:focus-visible {
      @include focus-ring;
    }
  }
}
```

- Every rule goes in `@layer custom` (above Bootstrap's `components` and `forms`, below `helpers` and `utilities`, so utilities still win). Don't add the layer-order statement: the build prepends `@use "layers"` to every output file.
- Override Bootstrap's `--bs-<component>-*` tokens before writing properties. A custom class with no Bootstrap base still names its tokens `--bs-<name>-*` (see `_kbd.scss`).
- Read shadcn's tokens (`--primary`, `--muted-foreground`, `--border`, `--ring`…) and Bootstrap's bridged scale (`--bs-radius-*`, `--bs-focus-ring-*`). Never hard-code colors. `light-dark()` only takes colors, never lengths or percentages.
- Use logical properties so RTL works, and `color-mix(in oklch, …)` for tints.
- Import the partial in `packages/css/scss/entries/shadcn-bootstrap.scss` (`@use "../components/<name>";`), next to its batch.
- Tokens belong in `packages/css/themes/themes.mjs` only; the bridge (`_bridge.scss`) stays unlayered and is not the place for component rules.

---

## Step 3: Write the React, Vue and Angular sources

Keep them thin: map props to Bootstrap classes, add `data-slot`, wire ids and `data-bs-*` attributes, no behavior. All three must render the **same classes** so one CSS file serves them.

| | React `registry/<name>/react/<name>.tsx` | Vue `registry/<name>/vue/*.vue` + `index.ts` | Angular `registry/<name>/angular/<name>.ts` |
| --- | --- | --- | --- |
| Style | function components, React 19 ref as prop, no `forwardRef` | `<script setup lang="ts">` SFCs | standalone, signal `input()` / `model()` |
| Props | `variant`, `size`, `className`; `xVariants()` helper | same props, `class` | same inputs, `sb` prefix |
| Polymorphism | `asChild` (clone the child) | `as` | directive on the native element (`button[sbButton], a[sbButton]`) |
| Form values | `checked`/`onCheckedChange`, `value`/`onValueChange` | `v-model`, `default-checked` | `model()`, works with `ngModel` on directives |
| Helpers | `import { cn } from "@/lib/utils"` | `cn` from `@/lib/utils`; `index.ts` exports the parts and shared helpers | no `cn`; import siblings from `./button` |

- Composite parts in Angular are elements (`sb-card-header`); native elements get directives (`<input sbInput>`). Export an `Sb<Name>Imports` array when there are several parts.
- Start a React file with `"use client"` when it uses state, context or effects.
- Cross-component imports use `@/components/ui/<dep>` in React and Vue and `./<dep>` in Angular; list each dependency in the manifest.
- Mirror shadcn's API names and parts (check ui.shadcn.com); document deliberate differences in a comment at the top of the file, as `dialog.tsx` and `dropdown-menu.tsx` do.

---

## Step 4: Add the manifest, example markup and catalog status

`registry/<name>/<name>.json` must list every file and validate against `registry/schema.json`:

```json
{
  "$schema": "../schema.json#/$defs/manifest",
  "name": "widget",
  "title": "Widget",
  "description": "One sentence, as in shadcn's docs.",
  "tier": 1,
  "bootstrap": { "classes": [".widget", ".widget-header"], "js": false },
  "files": [
    { "path": "widget.css", "type": "css" },
    { "path": "widget.example.html", "type": "example" },
    { "path": "react/widget.tsx", "type": "react" },
    { "path": "vue/Widget.vue", "type": "vue" },
    { "path": "vue/index.ts", "type": "vue" },
    { "path": "angular/widget.ts", "type": "angular" }
  ],
  "registryDependencies": [],
  "cssVars": ["--card", "--card-foreground", "--radius"],
  "variants": [{ "name": "default", "classes": "widget" }]
}
```

- `widget.css` has no file in the folder: the build compiles it from `_widget.scss`.
- Set `bootstrap.js: true` whenever the markup relies on a Bootstrap plugin (`data-bs-toggle`, `data-bs-slide`, `data-bs-type`…).
- `registry/<name>/<name>.example.html` holds plain Bootstrap markup in sections headed `<!-- example: Title -->`. The first section is also the CSS preview on the docs page. Cover default, every variant and size, disabled and invalid states, and an RTL-sensitive layout where relevant.
- In `registry/catalog.json`, keep `status` as `"built"` and set `release` to the version that will first publish the change (the next minor before 1.0, for example `0.1.0` while the package is still `0.0.3`). The build fails when a manifest exists for a component that isn't `built`, or the reverse.
- If the manifest has `variants`, teach `variantHtml` in `docs/src/pages/docs/components/[slug].astro` how to render one, or the variants table shows empty outputs.

---

## Step 5: Teach the docs converter the markup

The React / Vue / Angular tabs on every docs page are generated from the HTML by `docs/src/lib/frameworks.ts`; never hand-write framework snippets. Extend `map()`:

- Simple parts that map one class to one component go in the declarative `RULES` array: `{ comp: "WidgetHeader", module: "widget", cls: "widget-header", angular: el_("sb-widget-header") }`, with `props` (class to prop), `bools`, `attrProps`, `drop` (attributes the component renders itself, such as `role`, `aria-*`, `data-bs-*`), `asChildTags` and `noChildren` as needed.
- Root components whose props come from classes (variants, sizes) go in `COMPONENTS` plus a branch in `map()`; parts that depend on siblings, children or styles go in `mapComposite()`.
- Angular uses `dir_("sbWidget")` for directives and `el_("sb-widget")` for elements.

Then open the page and read all four tabs: every example should produce idiomatic component usage with correct imports, and nothing should fall back to raw classes.

---

## Step 6: Build, lint and build the docs

```sh
npm run build       # dist/css, validates and builds dist/registry, regenerates the plan
npm run lint        # stylelint over packages/css/**/*.scss
npm run docs:build  # build, then the static docs into docs/dist
```

`npm run build` fails on an invalid manifest, a file with no source, an unknown `registryDependencies` entry, or a catalog mismatch. Never edit `dist/` or `docs/dist/`.

---

## Step 7: Type-check the sources

Component sources aren't type-checked in CI yet. In a scratch folder outside the repo, copy the sources in the layout the CLI will use (`components/ui/*.tsx`, `components/ui/<name>/*.vue`, `ui/*.ts`, plus every dependency), map `@/lib/*` to the repo's `registry/_lib/*` and `@/components/ui/*` to the copied folder, and run:

- React 19: `npx tsc --noEmit` with `"jsx": "react-jsx"`, `"strict": true` and `@types/react@19`.
- Vue 3: `npx vue-tsc --noEmit`.
- Angular 20: the simplest check is `ng build` in a scratch Angular 20 app with the files in `src/app/ui/` and a component that imports them.

---

## Step 8: Check the page in the browser

Run `npm run docs:dev` (or the `docs` entry in `.claude/launch.json`) and open `http://localhost:4321/docs/components/<name>/`:

1. Light and dark mode, with each example's own toggles. Colors animate over 150ms; wait before judging.
2. `dir="rtl"` on `<html>`: spacing, icons and carets mirror.
3. Keyboard: every interactive part is reachable with Tab and shows the 3px ring; overlays close on Escape; menus and tabs respond to arrow keys.
4. Disabled and invalid (`.is-invalid`, `aria-invalid`) states look like shadcn's.
5. The CSS preview, which loads only Bootstrap, `tokens.css`, `bridge.css`, dependencies and this file, matches the bundle preview.
6. Compare with the same component on ui.shadcn.com.
