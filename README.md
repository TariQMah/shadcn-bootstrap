# shadcn-bootstrap

[![npm](https://img.shields.io/npm/v/shadcn-bootstrap)](https://www.npmjs.com/package/shadcn-bootstrap)

**Docs:** [shadcn-bootstrap.vercel.app](https://shadcn-bootstrap.vercel.app)

The [shadcn/ui](https://ui.shadcn.com) look and "own your code" workflow for **Bootstrap 6**, in **React, Next.js, Vue and Angular**.

> **Unofficial community port.** Not affiliated with or endorsed by shadcn. shadcn/ui is MIT licensed and its notice is kept in [LICENSE](LICENSE).

Like shadcn/ui, you get components with the same structure and props, copied into your project:

```tsx
<Card>
  <CardHeader>
    <CardTitle>Create project</CardTitle>
    <CardDescription>Deploy your new project in one click.</CardDescription>
  </CardHeader>
  <CardFooter>
    <Button variant="outline">Cancel</Button>
    <Button>Deploy</Button>
  </CardFooter>
</Card>
```

React and Next.js get `.tsx` components, Vue gets single-file components, Angular gets standalone components and directives (`<button sbButton variant="outline">`). They render Bootstrap 6 classes, Bootstrap's JavaScript supplies behavior through `data-bs-*` attributes, and shadcn-bootstrap's CSS supplies the look. Plain HTML projects skip the components and write the Bootstrap markup directly.

The CSS comes in three layers on top of stock Bootstrap:

1. **Tokens**: shadcn's variables (`--background`, `--primary`, `--ring`, `--radius`…) with light and dark values via `light-dark()`.
2. **Bridge**: maps those tokens onto Bootstrap 6's `--bs-*` variables, so plain Bootstrap markup already looks like shadcn.
3. **Components**: per-component CSS you copy into your project and edit.

Tokens and components sit in Bootstrap 6's `custom` cascade layer, so Bootstrap utilities still win. The bridge's `:root` block is unlayered, because Bootstrap 6 alpha.2 emits its own `:root` tokens unlayered; load shadcn-bootstrap after Bootstrap. The same CSS also works in plain HTML and server templates.

**Status:** early release, `0.0.3` on npm and jsDelivr. <!-- x-release-please-version --> Targets Bootstrap `6.0.0-alpha.2` (pin exact versions; Alpha 2 includes XSS fixes over Alpha 1). Tokens, bridge and 8 components (Button, Badge, Card, Alert, Input, Label, Checkbox, Switch) are released, each as CSS plus React, Vue and Angular components. All 66 components are built in the repository (CSS plus React, Vue and Angular); the rest ship as "Built · unreleased" until later releases. See the [docs changelog](https://shadcn-bootstrap.vercel.app/docs/changelog/) for Alpha 2 notes.

## Use it in your framework

```bash
npm install bootstrap@6.0.0-alpha.2 shadcn-bootstrap
```

Import Bootstrap's CSS first, then shadcn-bootstrap, once at the app root. Bootstrap 6's JavaScript is ESM and reads `document`, so load it on the client:

| Framework | CSS | Bootstrap JavaScript |
| --- | --- | --- |
| React (Vite) | `src/main.tsx`: `import "bootstrap/dist/css/bootstrap.min.css"; import "shadcn-bootstrap";` | `import "bootstrap";` in `src/main.tsx` |
| Next.js (App Router) | `app/layout.tsx`: same two imports | Client component: `useEffect(() => { import("bootstrap"); }, [])` |
| Vue (Vite) | `src/main.ts`: same two imports | `import "bootstrap";` in `src/main.ts` |
| Nuxt | `nuxt.config.ts`: `css: ["bootstrap/dist/css/bootstrap.min.css", "shadcn-bootstrap"]` | `plugins/bootstrap.client.ts`: `await import("bootstrap")` |
| Angular | `angular.json` `styles`: Bootstrap's CSS, then `node_modules/shadcn-bootstrap/dist/css/shadcn-bootstrap.min.css` | `afterNextRender(() => import("bootstrap"))` in the root component |

Then add components with the CLI (`npx shadcn-bootstrap add button card`, planned for 0.1.0) and use them like shadcn/ui. Until the CLI ships, the component files are in the package under `node_modules/shadcn-bootstrap/dist/registry/<name>/` (`react/`, `vue/`, `angular/` and the CSS) to copy by hand. The [docs](https://shadcn-bootstrap.vercel.app/docs/) have a full guide per framework, and every example has React, Vue, Angular and HTML tabs.

## Install from the CDN (no build step)

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/css/bootstrap.min.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/shadcn-bootstrap@0.0.3/dist/css/shadcn-bootstrap.min.css"> <!-- x-release-please-version -->
<script type="module" src="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js"></script>
```

Load Bootstrap first, then shadcn-bootstrap. Bootstrap 6's JS is ESM-only, so its script needs `type="module"`.

## Theming

Switch base color by loading a theme file after the bundle, or paste a block from the docs theme generator:

<!-- x-release-please-start-version -->
```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/shadcn-bootstrap@0.0.3/dist/css/themes/slate.css">
```
<!-- x-release-please-end -->

Dark mode follows the OS by default. Force it with Bootstrap's attribute on any element: `<html data-bs-theme="dark">`.

Browser support matches Bootstrap 6 Alpha 2: Chrome/Edge 138+, Firefox 147+, Safari 26+.

## Develop

Requires Node 22.23+ (the docs site uses Astro 7).

```bash
npm install
```

```bash
npm run build
```

```bash
npm run docs:dev
```

| Script | What it does |
| --- | --- |
| `npm run build` | Builds `dist/css` and validates and builds `dist/registry` |
| `npm run lint` | Stylelint over the Sass sources |
| `npm run typecheck` | Type-checks the React, Vue and Angular component sources |
| `npm run docs:dev` | Docs site at http://localhost:4321 |
| `npm run docs:build` | Static docs build in `docs/dist` |

## License

MIT. Includes shadcn/ui's MIT notice; see [LICENSE](LICENSE).
