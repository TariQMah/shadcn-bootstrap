# shadcn-bootstrap: Implementation Plan

Last updated 22 Nov 2026 · owner: Chris Achinga

> Internal working plan for maintainers and coding agents. Not linked from the README or the docs site. The component tables are generated from `registry/catalog.json` by `npm run build` (template: `agents/IMPLEMENTATION_PLAN.template.md`); edit the template, not this file.

This is the working plan for building shadcn-bootstrap. It turns the Build & Release Plan into tasks with file paths and acceptance criteria, records the decisions made since, and tracks every component. Check items off as they land.

> **Unofficial community port.** shadcn-bootstrap is not affiliated with or endorsed by shadcn. shadcn/ui is MIT licensed; its copyright notice is kept in [LICENSE](../LICENSE).

## Goal

Give Bootstrap 6 projects the shadcn/ui look and the shadcn "own your code" workflow. shadcn-bootstrap adds design tokens, a bridge onto Bootstrap's `--bs-*` variables, per-component CSS, and shadcn-style components, all copied into your project by a CLI.

**Primary audience: React, Next.js, Vue and Angular apps.** They get components with shadcn's structure and props (`<Button variant="outline" size="sm">`, `<Card>`, `<CardHeader>`, `<CardTitle>`…) that render Bootstrap 6 classes. Bootstrap's own JavaScript (`data-bs-*` attributes, delegated on `document`) supplies behavior in every framework. **Plain HTML projects** keep the Bootstrap markup and use the same CSS.

**v1.0 ships** tokens + bridge, Tiers 1 and 2 (55 of shadcn's 66 components) as CSS plus React, Vue and Angular components, the registry on npm/jsDelivr, the `init` / `add` / `diff` / `list` CLI with framework detection, a precompiled CSS bundle, setup guides for React (Vite), Next.js, Vue (Vite, Nuxt) and Angular, and this docs site with a theme generator.

**Out of scope for v1:** components published as npm packages (they're copied, as in shadcn), Svelte/Solid components, forking or recompiling Bootstrap, Bootstrap 5 and earlier, charts, server-framework templates (Django, Jinja and others).

## Decisions and corrections

Checked against `bootstrap@6.0.0-alpha.2` (npm `next` tag) on 5 Dec 2026.

| Topic | Decision |
| --- | --- |
| Cascade layer | Bootstrap 6 declares `@layer colors, config, root, reboot, layout, content, forms, components, custom, helpers, utilities;`. The `custom` layer is empty and meant for user CSS. **All shadcn-bootstrap rules go in `@layer custom`** (the release plan said `components`): they beat Bootstrap's components and forms regardless of specificity and still lose to helpers/utilities. Every output file starts with the full layer-order statement so load order can't reorder layers. |
| Bridge is unlayered | `bootstrap@6.0.0-alpha.2` declares a `root` layer but emits its `:root` tokens **outside any layer**, and unlayered CSS beats every layer. The bridge's `:root` block is therefore unlayered and must load after Bootstrap. Everything else stays in `@layer custom`. Re-check on each alpha; if Bootstrap moves its tokens into `@layer root`, move the bridge into `custom`. |
| Color modes | Tokens use `light-dark()`. Bootstrap 6 sets `color-scheme: light dark` on `:root` and switches with `[data-bs-theme="light"/"dark"]`, so tokens follow the OS by default and any subtree can be forced. |
| Token source | Tokens live in `packages/css/themes/themes.mjs` (data + `renderTheme()`), not SCSS. The build and the docs theme generator import the same module, so the generator outputs exactly what ships. |
| Package | One npm package at the repo root (`package.json`), building into root `dist/`. The release plan's `packages/css/package.json` and `packages/css/registry/` paths are dropped. |
| Component CSS | Single source: `packages/css/scss/components/_<name>.scss`. `registry/<name>/` holds only the manifest and example HTML; the registry build compiles `dist/registry/<name>/<name>.css`. |
| v1 bar | The release plan says 53 components in scope but "12 components" in the launch checklist. **Tiers 1 + 2 are the v1.0 bar** (53, then 55 once Calendar and Date Picker moved to Tier 2: Bootstrap 6 ships a Datepicker). |
| Bootstrap 6 renames | `.form-check` → `.check` / `.radio`; `.form-switch` → `.switch`; `.form-select` → `select.form-control`; `.modal` → `.dialog`; `.offcanvas` → `.drawer`; `.dropdown` → `.menu`; `.ratio` → `.ratio-16x9` etc. New: `.chip` (presentation), `.stepper`, `.otp`, `.prose`, `.avatar`, `.combobox` / `.combobox-control` (Alpha 2 replaces Chip input), `.dialog-2xl`; Datepicker under `scss/forms`. |
| Variants | shadcn variants map to Bootstrap 6 classes, not new class names: default = `.btn-solid.theme-primary`, destructive = `.theme-danger`, outline = `.btn-outline`, ghost = `.btn-text`. Un-themed `.btn-outline` / `.btn-text` are restyled to shadcn's neutral outline/ghost. |
| Primary audience | React, Next.js, Vue, Angular (decided 22 Nov 2026), with shadcn's component structure. Plain HTML keeps Bootstrap markup. |
| Components | Copied into the user's project, never installed from npm. **React/Next.js:** function components in `components/ui/<name>.tsx` (React 19, ref as a prop, no `forwardRef`), shadcn's props (`variant`, `size`, `asChild`), `buttonVariants()`-style helpers, `data-slot` attributes, `cn` from `@/lib/utils`; no client-only code, so they work in server components. **Vue:** `<script setup>` SFCs in `components/ui/<name>/`, `as` instead of `asChild`, `v-model` (and `default-checked`) on form controls. **Angular:** standalone, signal inputs, `sb` prefix; directives on native elements (`<button sbButton variant="outline">`, `<input sbInput>`) so forms and a11y work as usual, elements for composites (`<sb-card>`, `<sb-switch>`), as spartan/ui does. All three render the same Bootstrap classes, so one CSS file per component serves every framework. Sources live in `registry/<name>/{react,vue,angular}/` and are type-checked against React 19, Vue 3 and Angular 20. |
| Framework setup | CSS: Bootstrap first, then shadcn-bootstrap, imported once at the app root (Next.js `app/layout.tsx`, Vite `main.tsx`/`main.ts`, Nuxt `css`, Angular `angular.json` `styles`). JavaScript: Bootstrap 6 is ESM and reads `document`, so it loads client-only (Next.js client component `useEffect`, Nuxt `.client` plugin, Angular `afterNextRender`); in client-only Vite apps a top-level `import "bootstrap"` is fine. |
| Docs syntax | Every component example has **React / Next.js**, **Vue**, **Angular** and **HTML** tabs. The framework versions are generated from the one HTML example at build time (`docs/src/lib/frameworks.ts` maps Bootstrap markup to components), so they can't drift. One choice applies site-wide. |
| Docs stack | Astro (decided). MDX prose; every HTML/CSS snippet renders its output; commands show their output. |
| Tests | Vitest + msw for the CLI, one end-to-end `init` + `add` test. Written when the CLI phase starts. |

## Repo layout

```
package.json                      published "shadcn-bootstrap" (npm workspaces: docs)
packages/css/themes/themes.mjs    tokens: base colors, accents, radius, renderTheme()
packages/css/scss/
  _layers.scss _bridge.scss _mixins.scss
  components/_<name>.scss         one partial per component
  entries/shadcn-bootstrap.scss   bridge + all components (build prepends tokens)
  entries/bridge.scss
registry/catalog.json             all 66 components: tier, batch, status, v6 base, approach
registry/schema.json              JSON Schema for manifests + catalog
registry/<name>/<name>.json       manifest (built components only)
registry/<name>/<name>.example.html  reference markup, split by <!-- example: Title -->
registry/<name>/react/<name>.tsx  React / Next.js component
registry/<name>/vue/*.vue, index.ts  Vue components + variant helpers
registry/<name>/angular/<name>.ts    Angular components / directives
registry/_lib/utils.ts            cn() helper (React, Vue)
scripts/build-css.mjs             dist/css: bundle, tokens, bridge, themes (+ .min, maps)
scripts/build-registry.mjs        validates registry, writes dist/registry (+ sha256 per file)
docs/                             Astro docs site
packages/cli/                     (phase 5) zero-dep CLI
```

## Phases

### Phase 1: Setup
- [x] npm name `shadcn-bootstrap` confirmed free (22 Nov 2026)
- [ ] **You:** publish placeholder `0.0.1` to reserve the name; claim the GitHub org/repo. Fallback name: `@achinga/shadcn-bootstrap`
- [x] Root package, npm workspaces (`docs`), `.editorconfig`, `.gitignore`, Stylelint config, browserslist = Bootstrap 6 floor
- [x] Dev tooling: Dart Sass, PostCSS (autoprefixer, cssnano), Stylelint, Ajv
- [x] `bootstrap@6.0.0-alpha.2` pinned as devDependency; `peerDependencies: ^6.0.0-alpha.2` (optional)
- [ ] CI workflow (`.github/workflows/ci.yml`): `npm ci` → `npm run build` → `npm run lint` → docs build
- [ ] ESLint for `scripts/` and `packages/cli/`

**Done when:** `npm run build` and `npm run lint` pass in CI on a clean clone.

### Phase 2: Tokens + bridge
- [x] `themes.mjs`: shadcn tokens (`--background`, `--foreground`, `--card`, `--popover`, `--primary`, `--secondary`, `--muted`, `--accent`, `--destructive`, `--border`, `--input`, `--ring`, `--radius`, `--chart-1…5`, `--sidebar-*`) as `light-dark()` pairs
- [x] Base colors zinc (default), slate, stone, neutral, gray; accents blue, green, orange, red, rose, violet, yellow; radius presets
- [x] `_bridge.scss`: maps tokens onto `--bs-bg-*`, `--bs-fg-*`, `--bs-border-*`, `--bs-radius-1…9`, `--bs-focus-ring-*`, `--bs-link-*`, `--bs-btn-input-*`, `--bs-control-*`, `--bs-{primary,secondary,danger}-*`
- [ ] Re-check every bridged name on each new Bootstrap alpha (script: diff `--bs-*` names in `bootstrap.css` against the bridge)
- [ ] Side-by-side page vs ui.shadcn.com for typography, surfaces and focus rings

**Done when:** plain Bootstrap markup with the bundle looks like shadcn in light and dark.

### Phase 3: Components
Build in batches (table below). For each component:
1. Read the v6 source (`node_modules/bootstrap/scss/**/_<component>.scss`) and its token map.
2. Write `packages/css/scss/components/_<name>.scss` in `@layer custom`, overriding `--bs-<component>-*` tokens first and properties second.
3. Write the components: `react/<name>.tsx`, `vue/*.vue` + `index.ts`, `angular/<name>.ts`, matching shadcn's component names and props. Type-check them.
4. Add `registry/<name>/<name>.json` (listing every file) + `<name>.example.html`; set `status: "built"` in `catalog.json`. If the component introduces new markup, teach `docs/src/lib/frameworks.ts` to map it.
5. Check light, dark, `dir="rtl"`, keyboard focus, disabled and invalid states on the docs page.

**Done when:** every Tier 1 and 2 component is built and passes visual + accessibility checks.

### Phase 4: Registry
- [x] `catalog.json` (all 66) and per-component manifests (files, `registryDependencies`, `cssVars`, variants)
- [x] `build-registry.mjs` validates against `schema.json`, checks file sources, dependency names and catalog status; fails the build on any error
- [x] Output `dist/registry/` with `registry.json` index and sha256 per file (for CLI edit detection)
- [x] Ship component sources per framework (`react`, `vue`, `angular` file types) and `lib/utils.ts`
- [ ] Type-check script in CI (`tsc` for React/Angular, `vue-tsc` for Vue) against pinned React, Vue and Angular versions

### Phase 5: CLI (`packages/cli`, zero runtime deps, Node 18+)
- [ ] Framework detection: `next.config.*` → Next.js; `vite.config.*` + `react` → React; `vite.config.*` + `vue` or `nuxt.config.*` → Vue/Nuxt; `angular.json` → Angular; otherwise plain HTML. Store it as `framework` in `components.json`
- [ ] `init`: write `components.json`, copy `tokens.css` + `bridge.css` to the framework's styles folder, print the imports for its entry file (`app/layout.tsx`, `src/main.tsx`, `src/main.ts`, `nuxt.config.ts`, `angular.json`) or, for plain HTML, the Bootstrap CDN `<link>`/`<script type="module">` with SRI. Never edit user source files
- [ ] `init` also writes `lib/utils.ts` (React, Vue) and an empty `components/index.css` that the entry file imports once
- [ ] `add <names…>`: resolve `registryDependencies`, copy the component for the detected framework plus its CSS, append an `@import` to `components/index.css`, store sha256 in `components.json`, refuse to overwrite edited files without `--overwrite`
- [ ] `diff <name>`: unified diff of upstream vs local
- [ ] `list`: available vs installed
- [ ] Fetch from jsDelivr at the pinned version; cache in `~/.cache/shadcn-bootstrap/<version>/`; custom registry URL
- [ ] Vitest + msw tests; e2e `init` + `add button` in fresh Next.js, Vite React, Vite Vue and Angular projects, and an empty folder
- [ ] Add `"bin": { "shadcn-bootstrap": "dist/bin/cli.js" }` to `package.json`

### Phase 6: Publish
- [ ] `.github/workflows/release.yml` on tag `v*`: build, registry validate, visual tests, `npm publish --provenance --access public`, smoke-test `npx shadcn-bootstrap@<v> list`, SRI hashes into release notes
- [ ] Purge jsDelivr `@latest` after release
- [ ] v0.1.0: batch 0 + CLI

### Phase 7: Docs + launch
- [x] Astro site: landing, introduction, installation, theming, dark mode, CLI, components index (all 66), component pages, theme generator
- [x] Snippets always show output (`<Example>`, `<Terminal>`; build fails on bare HTML/CSS/JSX/Vue/shell fences)
- [x] Framework guides: Next.js (App Router), React (Vite), Vue (Vite + Nuxt), Angular, each covering install, CSS import order, client-only Bootstrap JS and dark mode
- [x] React / Vue / Angular / HTML tabs on every example, generated from the HTML (`docs/src/lib/frameworks.ts`); component pages show each framework's source
- [ ] Starter repos (or StackBlitz links) for each framework guide
- [ ] Verify each guide end-to-end in a freshly generated app once the package is published
- [ ] Deploy (static host), search, SRI hashes in install docs once published
- [ ] v1.0.0 + launch post (dev.to, Bootstrap and frontend communities, Python Kenya)

## Components

Status: ✅ built · ⬜ planned. Batch 0 is the starter set; batches 1 to 6 complete v1.0; Tiers 3–4 ship in minor releases.

### Tier 1: CSS on existing Bootstrap parts (33, 33 built)

| | Batch | Component | Bootstrap 6 base | Approach | Release |
| --- | --- | --- | --- | --- | --- |
| ✅ | 0 | Button | `.btn` | `--bs-btn-*` overrides; variants default/secondary/destructive/outline/ghost/link; sizes sm/lg/icon | 0.0.1 |
| ✅ | 0 | Badge | `.badge` | default/secondary/destructive/outline variants | 0.0.1 |
| ✅ | 0 | Card | `.card` | header/title/description/content/footer spacing, card tokens | 0.0.1 |
| ✅ | 0 | Alert | `.alert` | default + destructive, icon slot via grid | 0.0.1 |
| ✅ | 0 | Input | `.form-control` | height, input border, ring on focus, file input | 0.0.1 |
| ✅ | 0 | Label | `.form-label` | weight/size, disabled peer state | 0.0.1 |
| ✅ | 0 | Checkbox | `.check` | `--bs-check-*` overrides, indeterminate | 0.0.1 |
| ✅ | 0 | Switch | `.switch` | track/thumb sizes, sm/lg | 0.0.1 |
| ✅ | 1 | Textarea | `.form-control` | `field-sizing: content` auto-grow | 0.0.4 |
| ✅ | 1 | Native Select | `select.form-control` | caret, height parity with Input | 0.0.4 |
| ✅ | 1 | Radio Group | `.radio` | stacked group layout | 0.0.4 |
| ✅ | 1 | Slider | `.form-range` | track/thumb on shadcn tokens | 0.0.4 |
| ✅ | 1 | Field | `.form-field`, `.form-label`, validation | field/label/description/error layout, horizontal variant | 0.0.4 |
| ✅ | 1 | Input Group | `.input-group` | addons, buttons, icons inside | 0.0.4 |
| ✅ | 1 | Toggle | `.btn` + `aria-pressed` (`data-bs-toggle="button"`) | pressed state, outline variant | 0.0.4 |
| ✅ | 1 | Toggle Group | `.btn-group` + `.btn-check` | single/multiple, joined borders | 0.0.4 |
| ✅ | 1 | Button Group | `.btn-group` | joined radii, separator, vertical | 0.0.4 |
| ✅ | 2 | Avatar | `.avatar`, `.avatar-stack` | round, fallback initials, group | 0.0.4 |
| ✅ | 2 | Aspect Ratio | `.ratio-*` | docs + `aspect-ratio` helper | 0.0.4 |
| ✅ | 2 | Breadcrumb | `.breadcrumb` | separators, ellipsis, muted links | 0.0.4 |
| ✅ | 2 | Pagination | `.pagination` | ghost/outline buttons, active state | 0.0.4 |
| ✅ | 2 | Progress | `.progress` | thin track, primary bar | 0.0.4 |
| ✅ | 2 | Skeleton | custom `.skeleton` (Bootstrap's `placeholder-pulse` keyframes) | muted pulse | 0.0.4 |
| ✅ | 2 | Spinner | `.spinner-rotate` on a lucide loader icon | sizes, inherits color, `role="status"` | 0.0.4 |
| ✅ | 2 | Separator | `hr`, `.vr` | horizontal/vertical, border token | 0.0.4 |
| ✅ | 2 | Kbd | `kbd` element (custom) | key cap style, group | 0.0.4 |
| ✅ | 2 | Table | `.table` | header/row/hover/caption/footer | 0.0.4 |
| ✅ | 2 | Item | custom `.item` | media/content/actions layout, variants | 0.0.4 |
| ✅ | 2 | Empty | custom `.empty` | icon/title/description/actions | 0.0.4 |
| ✅ | 2 | Scroll Area | custom `.scroll-area` | `scrollbar-width` / `scrollbar-color` | 0.0.4 |
| ✅ | 2 | Code Block | `pre` / `code` (custom `.code-block`) | header, line numbers, highlighted/diff lines, wrap toggle, copy-button slot | 0.0.4 |
| ✅ | 2 | Typography | `.prose` + type utilities | h1 to h4, lead, muted, blockquote, lists, inline code | 0.0.4 |
| ✅ | 2 | Direction | `dir` on a `display: contents` wrapper | DirectionProvider; logical properties everywhere | 0.0.4 |

### Tier 2: Restyle Bootstrap 6 JS components (22, 22 built)

| | Batch | Component | Bootstrap 6 base | Approach | Release |
| --- | --- | --- | --- | --- | --- |
| ✅ | 3 | Dialog | `.dialog` | overlay, centered content, header/footer, close | 0.0.4 |
| ✅ | 3 | Alert Dialog | `.dialog` (static) | no dismiss on backdrop, action/cancel footer | 0.0.4 |
| ✅ | 3 | Drawer | `.drawer-bottom` | handle bar, rounded top | 0.0.4 |
| ✅ | 3 | Sheet | `.drawer-start/end/top/bottom` | side sheets, widths | 0.0.4 |
| ✅ | 3 | Popover | native `popover` + CSS anchor positioning, `.popover` look | rich content from markup, popover tokens, no arrow | 0.0.4 |
| ✅ | 3 | Hover Card | `.popover` look, CSS `:hover`/`:focus-within` | open/close delays as transition delays | 0.0.4 |
| ✅ | 3 | Tooltip | `.tooltip` (Bootstrap Tooltip) | foreground bg, small text, arrow | 0.0.4 |
| ✅ | 3 | Toast | `.toast`, `.toast-container` | Sonner-like stack and rich colors (JS queue is an open decision) | 0.0.4 |
| ✅ | 4 | Dropdown Menu | `.menu` | items, shortcuts, checks, sub-menus, separators | 0.0.4 |
| ✅ | 4 | Context Menu | `.menu` on `contextmenu` | trigger docs + tiny helper snippet | 0.0.4 |
| ✅ | 4 | Menubar | `.menu` (Bootstrap Menu) | bar with triggers | 0.0.4 |
| ✅ | 4 | Navigation Menu | `.nav` + `.menu` | mega-menu panels | 0.0.4 |
| ✅ | 4 | Select | `.combobox` (Bootstrap Combobox, no search) | trigger styled like Input, check marks, form value | 0.0.4 |
| ✅ | 4 | Combobox | `.combobox` / `.combobox-control` (Bootstrap Combobox; Alpha 2 replaces Chip input) | button trigger + search, or `.combobox-control` for multiple/custom; empty state | 0.0.4 |
| ✅ | 4 | Tabs | `.nav` + `.tab-pane` (Bootstrap Tab) | muted pill list (shadcn style), line variant, vertical | 0.0.4 |
| ✅ | 4 | Sidebar | `.md:drawer` + Toggler | collapsible (offcanvas/icon), mobile drawer, sidebar tokens | 0.0.4 |
| ✅ | 5 | Accordion | `.accordion`, `details`/`summary` | borderless items, chevron | 0.0.4 |
| ✅ | 5 | Collapsible | `.collapse` | trigger + content | 0.0.4 |
| ✅ | 5 | Carousel | `.carousel` | outline prev/next buttons | 0.0.4 |
| ✅ | 5 | Input OTP | `.otp`, `.otp-input` (Bootstrap OtpInput) | joined slots, separator | 0.0.4 |
| ✅ | 6 | Calendar | `[data-vc="calendar"]` / Datepicker (`data-bs-toggle="datepicker"` + `data-bs-inline="true"`) | restyle Bootstrap Datepicker inline calendar via `--bs-datepicker-*` to shadcn tokens; outline nav; `.calendar` restores bordered panel | 0.0.4 |
| ✅ | 6 | Date Picker | Datepicker popup (`data-bs-toggle="datepicker"`) on `.form-control.date-picker` / `.date-picker-trigger` | Input- or outline-button trigger; popup uses calendar CSS; single and `multiple-ranged` | 0.0.4 |

### Tier 3: Needs JS that Bootstrap doesn't ship (4, 4 built)

| | Batch | Component | Bootstrap 6 base | Approach | Release |
| --- | --- | --- | --- | --- | --- |
| ✅ | – | Chart | custom `.chart` (no Bootstrap chart base; `--chart-1…5` from themes) | `.chart` aliases series tokens; presentational tooltip/legend chrome; app wires the chart library | 0.0.4 |
| ✅ | – | Command | custom `.command` (Combobox is a form select, not a palette) | custom `.command` + Dialog for CommandDialog; no cmdk; app filters | 0.0.4 |
| ✅ | – | Data Table | custom `.data-table` on `.table` | CSS chrome on Table; sorting/filtering stays with the app or a table library | 0.0.4 |
| ✅ | – | Resizable | custom | CSS + markup first; small ESM helper later | 0.0.4 |

### Tier 4: Newest shadcn additions (7, 7 built)

| | Batch | Component | Bootstrap 6 base | Approach | Release |
| --- | --- | --- | --- | --- | --- |
| ✅ | – | Attachment | custom | Custom `.attachment` media/meta/actions with upload states, sizes, orientation, group, trigger | 0.0.4 |
| ✅ | – | Bubble | custom | Custom `.bubble` surface with variants, align, content, optional reactions, group | 0.0.4 |
| ✅ | – | Marker | custom | Custom `.marker` status/separator/border with icon + content | 0.0.4 |
| ✅ | – | Message | custom | Custom `.message` row layout (avatar, align, header/content/footer, group); compose Avatar + Bubble | 0.0.4 |
| ✅ | – | Message Scroller | custom | Custom `.message-scroller` scroll frame composing `.scroll-area`; presentational only | 0.0.4 |
| ✅ | – | Questionnaire | custom `.questionnaire` (compose `.radio` / `.check` / `.form-control` / `.progress` / `.btn` / `.card`; Bootstrap `.stepper` is unrelated) | Custom layout mirroring shadcn Questionnaire parts; no step state; host owns previous/next/skip | 0.0.4 |
| ✅ | – | Trace | custom `.trace` (Collapsible / `details`) | icon/title/description/status; shimmer via skeleton pulse; expand via Collapsible | 0.0.4 |

## Open decisions
- [ ] Package name: keep `shadcn-bootstrap` or rebrand
- [ ] Packaging: one npm package (current) or styles + CLI split
- [ ] Ship small JS extras (toast queue, combobox helpers) in v1 or v1.1
- [x] Docs site stack: **Astro**
- [x] License: **MIT** (with shadcn's notice)

## Risks
| Risk | Mitigation |
| --- | --- |
| Bootstrap 6 is alpha; tokens, classes and layering can change (alpha.2 still emits `:root` tokens outside its declared `root` layer) | Exact pin, CI on each prerelease, all mappings in `_bridge.scss`, a name-diff script |
| Browser floor Chrome/Edge 138+, Firefox 147+, Safari 26+ (Alpha 2) | Same floor, stated in docs; no fallbacks needed for `oklch()`, `color-mix()`, `light-dark()` |
| Tier 3 needs JS Bootstrap doesn't ship | CSS + markup first, recommend a behavior library, small ESM helpers later |
| Using the "shadcn" name | "Unofficial community port" everywhere, no logo, credit in LICENSE/README, rename if asked |
| Bootstrap 6 JS touching `document` during server rendering (Next.js, Nuxt, Angular SSR) | Guides load it client-only; CLI prints the client-only pattern for SSR frameworks |
| Three component implementations per component to maintain | Keep components thin (props → classes, no behavior), generate docs usage from one HTML source, type-check all three in CI |
| Overlap with Shadstrap / Bootwind | Lead with Bootstrap 6 support, first-class React/Next.js/Vue/Angular guides, and the registry + CLI ownership model |

## v1 launch checklist
- [ ] Name reserved (npm placeholder, GitHub org/repo)
- [x] README, npm description and docs say "unofficial community port"
- [x] LICENSE includes shadcn's MIT notice
- [ ] 55 components render correctly in light and dark mode
- [ ] Keyboard navigation and visible focus on every interactive component
- [ ] WCAG AA contrast for every theme
- [ ] `npx shadcn-bootstrap init && add button` in fresh Next.js, Vite React, Vite Vue, Angular and plain HTML projects
- [ ] Framework guides checked against the current Next.js, Vite, Nuxt and Angular releases
- [ ] npm package live, jsDelivr URLs resolving
- [ ] CLI on Node 18+ (macOS, Linux, Windows)
- [ ] SRI hashes in docs and release notes
- [ ] README: CDN install, CLI install, theming
- [ ] Docs deployed with theme generator
- [ ] CHANGELOG and CONTRIBUTING (adding a component to the registry)
- [ ] Launch post and community shares
