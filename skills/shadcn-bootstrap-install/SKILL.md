---
name: shadcn-bootstrap-install
description: Add shadcn-bootstrap, an unofficial community port of shadcn/ui for Bootstrap 6, to a plain HTML or server-rendered project from the jsDelivr CDN or npm. Covers the stylesheet order (Bootstrap first, then shadcn-bootstrap), loading Bootstrap 6's ESM JavaScript, base color theme files, and writing Bootstrap 6 markup that picks up the shadcn look. Use when installing shadcn-bootstrap, adding it to a static site or server templates (Django, Rails, Laravel, PHP), linking it from a CDN, importing its CSS from npm without a framework, or when buttons and cards look like stock Bootstrap instead of shadcn. For React, Next.js, Vue or Angular, use the matching framework skill instead.
guide: /docs/installation/
---

# Install shadcn-bootstrap (plain HTML)

shadcn-bootstrap is an unofficial community port of shadcn/ui for Bootstrap 6 (`6.0.0-alpha.2`). It is not affiliated with or endorsed by shadcn or the Bootstrap team. It ships CSS in three layers on top of stock Bootstrap: **tokens** (shadcn's `--background`, `--primary`, `--ring`, `--radius`…), a **bridge** that maps them onto Bootstrap's `--bs-*` variables, and **component CSS**. Plain HTML projects use the CSS and write Bootstrap 6 markup directly; the React, Vue and Angular components are for framework projects.

Using a framework? Use `shadcn-bootstrap-react`, `shadcn-bootstrap-next`, `shadcn-bootstrap-vue` or `shadcn-bootstrap-angular` instead.

## Workflow

- [ ] Step 1: Choose CDN or npm
- [ ] Step 2 (CDN): Link the stylesheets and script
- [ ] Step 3 (npm): Install and import
- [ ] Step 4: Optionally switch the base color
- [ ] Step 5: Write Bootstrap 6 markup
- [ ] Step 6: Verify

---

## Step 1: Choose CDN or npm

- **CDN (jsDelivr)**: no build step. Best for static pages, server templates and prototypes.
- **npm**: when a bundler already processes your CSS and JS, or you want the files in `node_modules`.

Requirements for both:

- Bootstrap **6** (`6.0.0-alpha.2`). Bootstrap 5 isn't supported; its class names differ.
- Browsers: Bootstrap 6 Alpha 2's floor. Chrome and Edge 138+, Firefox 147+, Safari 26+.
- Both projects are pre-1.0, so pin exact versions. Find the current shadcn-bootstrap release with `npm view shadcn-bootstrap version` and use that number wherever this skill says `<version>`.

---

## Step 2 (CDN): Link the stylesheets and script

Bootstrap's CSS goes first, shadcn-bootstrap's second. The order matters: the bridge's `:root` block is unlayered (Bootstrap 6 alpha.2 emits its own `:root` tokens outside any layer), so it only wins when it loads after Bootstrap. Bootstrap 6's JavaScript is ESM-only, so its script needs `type="module"`.

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/css/bootstrap.min.css"
        integrity="sha384-MKn5NWVBEuQXJE7TSKSgPUmMiSCmVTfCsR+VSSeQpHnoyJQZZFn/kBn+Ht5jZDPQ" crossorigin="anonymous">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/shadcn-bootstrap@<version>/dist/css/shadcn-bootstrap.min.css">
</head>
<body>
  <div class="d-flex gap-2">
    <button class="btn btn-solid theme-primary">Get started</button>
    <button class="btn btn-outline">Learn more</button>
  </div>
  <script type="module" src="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js"
          integrity="sha384-+PW0IDVGGwmpaBQvcXY+W0BcpHpITFB3dSfSoGvDdHtLbrLpSbpGcvtQRM/BJpz+" crossorigin="anonymous"></script>
</body>
</html>
```

- The two SRI hashes above are for Bootstrap `6.0.0-alpha.2` only. For shadcn-bootstrap, copy the hash for the exact file and version from jsDelivr's package page (jsdelivr.com/package/npm/shadcn-bootstrap). Never guess an SRI hash, and keep `crossorigin="anonymous"` when you add one.
- Keep the version in every URL so an update never changes the page unannounced.
- `bootstrap.bundle.min.js` includes Floating UI (menus, popovers, tooltips) and Vanilla Calendar Pro (datepicker).
- `shadcn-bootstrap.min.css` contains tokens, bridge and the CSS of every component released in that version. All 66 components are built in the repository; only those whose catalog `release` is at or below `<version>` are in the published package (eight in `0.0.x`; the rest target `0.1.0`).

---

## Step 3 (npm): Install and import

```sh
npm install --save-exact bootstrap@6.0.0-alpha.2 shadcn-bootstrap
```

Import both stylesheets in order from your CSS entry (or your bundler's CSS entry):

```css
@import "bootstrap/dist/css/bootstrap.css";
@import "shadcn-bootstrap";
```

`shadcn-bootstrap` resolves to `dist/css/shadcn-bootstrap.min.css` through the package's `exports`. The package also exports the pieces on their own:

| Import | File | Contains |
| --- | --- | --- |
| `shadcn-bootstrap` | `dist/css/shadcn-bootstrap.min.css` | tokens + bridge + all released component CSS |
| `shadcn-bootstrap/tokens.css` | `dist/css/tokens.css` | shadcn tokens (zinc base) only |
| `shadcn-bootstrap/bridge.css` | `dist/css/bridge.css` | tokens mapped onto `--bs-*` |
| `shadcn-bootstrap/themes/<base>.css` | `dist/css/themes/<base>.css` | token values for another base color |

Tokens plus bridge alone already make stock Bootstrap markup look like shadcn; the component CSS adds the details (sizes, rings, variants).

Without a bundler, link the files from `node_modules` the same way as the CDN (`node_modules/bootstrap/dist/css/bootstrap.min.css`, then `node_modules/shadcn-bootstrap/dist/css/shadcn-bootstrap.min.css`).

For JavaScript, import Bootstrap from a module entry, or load its bundle with `<script type="module">`:

```js
import "bootstrap";
```

Bootstrap's JS reads `document`, so never run it on the server.

---

## Step 4: Optionally switch the base color

Five base colors ship as theme files: `zinc` (default), `slate`, `stone`, `neutral` and `gray`. Each only sets token values, so load it **after** the bundle:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/shadcn-bootstrap@<version>/dist/css/themes/slate.css">
```

For accent colors, radius, scoped themes and dark mode, use the `shadcn-bootstrap-theming` skill.

---

## Step 5: Write Bootstrap 6 markup

Plain HTML uses Bootstrap 6 class names, which differ from Bootstrap 5. Check names in `node_modules/bootstrap/dist/css/bootstrap.css` before using one.

| shadcn | Bootstrap 6 markup |
| --- | --- |
| Button (default) | `<button class="btn btn-solid theme-primary">` |
| Button secondary / destructive | `btn btn-solid theme-secondary` / `btn btn-solid theme-danger` |
| Button outline / ghost / link | `btn btn-outline` / `btn btn-text` / `btn btn-link` |
| Button sizes | add `btn-sm`, `btn-lg`, or `btn-icon` (square) |
| Badge | `<span class="badge">`, `badge theme-danger`, `badge badge-outline` |
| Input | `<input class="form-control">` with `<label class="form-label">` |
| Checkbox / Switch | `<input type="checkbox" class="check">` / `<div class="switch"><input type="checkbox" role="switch"></div>` |
| Card | `.card` > `.card-header` (`.card-title`, `.card-description`), `.card-body`, `.card-footer` |
| Alert | `<div class="alert" role="alert">` with `.alert-title`, `.alert-description` |
| Muted text | `fg-3` (not `text-muted` or `text-body-secondary`) |

Every component's reference markup is in the package at `node_modules/shadcn-bootstrap/dist/registry/<name>/<name>.example.html` (sections split by `<!-- example: Title -->`), and in the **HTML** tab of each docs component page. Copy from there rather than writing markup from memory.

Behavior comes from Bootstrap's data API: `data-bs-toggle="dialog"`, `"drawer"`, `"menu"`, `"collapse"`, `"tab"`, `"tooltip"`, `"popover"`, `"combobox"` and `data-bs-dismiss`. These only work once Step 2's or Step 3's script has loaded.

---

## Step 6: Verify

1. Open the page. The primary button should be a flat near-black fill (zinc) with rounded corners, not Bootstrap's blue. If it looks like stock Bootstrap, shadcn-bootstrap loaded before Bootstrap or not at all.
2. Tab to a button or input: a soft 3px ring with no offset should appear.
3. Toggle the OS between light and dark mode. The page follows it (Bootstrap 6 sets `color-scheme: light dark`). `<html data-bs-theme="dark">` forces dark.
4. Click a `data-bs-toggle="collapse"` trigger to confirm Bootstrap's JavaScript runs, and check the console for module errors (a missing `type="module"` is the usual cause).
5. Add `dir="rtl"` to `<html>` and confirm the layout mirrors.
