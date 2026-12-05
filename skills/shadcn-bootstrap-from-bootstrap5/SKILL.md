---
name: shadcn-bootstrap-from-bootstrap5
description: Move a Bootstrap 5 project to Bootstrap 6 plus shadcn-bootstrap, an unofficial community port of shadcn/ui for Bootstrap 6. Covers the Bootstrap 6 alpha renames (btn-primary to btn-solid theme-primary, alert-danger to alert theme-danger, form-check to check, form-switch to switch, form-select to select.form-control, modal to a native dialog, offcanvas to drawer, dropdown to menu, text-muted to fg-3, fs-1 to fs-6 to the fs-xs to fs-6xl scale), responsive prefixes (col-md-6 to md:col-6, d-md-flex to md:d-flex), the ESM-only JavaScript with Floating UI instead of Popper, renamed plugins and events (Modal to Dialog, show.bs.modal to show.bs.dialog), Sass @use instead of @import, and replacing Sass color variables with shadcn tokens. Use when upgrading from Bootstrap 5 to Bootstrap 6, giving a Bootstrap 5 site the shadcn look, or when Bootstrap 5 classes stop working after installing shadcn-bootstrap.
guide: /docs/installation/
---

# Move a Bootstrap 5 project to Bootstrap 6 and shadcn-bootstrap

shadcn-bootstrap is an unofficial community port of shadcn/ui for Bootstrap 6. It does not support Bootstrap 5: its CSS styles Bootstrap 6 class names, and Bootstrap 6 (`6.0.0-alpha.2`) renamed much of Bootstrap 5. So the work is mostly a Bootstrap 5 to 6 upgrade; the shadcn look then comes from loading one more stylesheet.

Bootstrap 6 is alpha. Every rename below was checked against `6.0.0-alpha.2`; for anything not listed, check the installed CSS before keeping a class (Step 7).

## Workflow

- [ ] Step 1: Inventory the Bootstrap 5 usage
- [ ] Step 2: Install Bootstrap 6 and shadcn-bootstrap
- [ ] Step 3: Update the JavaScript
- [ ] Step 4: Rename components
- [ ] Step 5: Rename utilities and grid classes
- [ ] Step 6: Replace Sass customization with tokens
- [ ] Step 7: Check every class name
- [ ] Step 8: Verify

---

## Step 1: Inventory the Bootstrap 5 usage

Find where Bootstrap is loaded (CDN `<link>`/`<script>`, `import "bootstrap"`, a Sass entry with `@import "bootstrap"`), every `data-bs-*` attribute, every JavaScript call (`new bootstrap.Modal`, `bootstrap.Tooltip.getOrCreateInstance`), every event listener (`show.bs.modal`) and the Sass variables the project overrides (`$primary`, `$border-radius`, `$font-family-base`…).

```sh
grep -rnoE 'data-bs-[a-z-]+="?[a-z-]*' src | sort | uniq -c | sort -rn
grep -rnE 'bootstrap\.(Modal|Offcanvas|Dropdown|Tooltip|Popover|Collapse|Toast|Tab)|\.bs\.(modal|offcanvas|dropdown)' src
grep -rnE '^\$[a-z-]+:' src --include=*.scss
```

Work on a branch, and convert one page or template at a time.

---

## Step 2: Install Bootstrap 6 and shadcn-bootstrap

Pin exact versions; both are pre-release.

```sh
npm install --save-exact bootstrap@6.0.0-alpha.2 shadcn-bootstrap
```

npm also installs Bootstrap 6's peer dependencies, `@floating-ui/dom` (positioning, replacing Popper) and `vanilla-calendar-pro` (the datepicker). Remove `@popperjs/core` once nothing imports it.

Load Bootstrap's CSS first, then shadcn-bootstrap:

```css
@import "bootstrap/dist/css/bootstrap.css";
@import "shadcn-bootstrap";
```

From a CDN, use Bootstrap 6's `bootstrap.min.css` and `bootstrap.bundle.min.js`, then `https://cdn.jsdelivr.net/npm/shadcn-bootstrap@<version>/dist/css/shadcn-bootstrap.min.css`, all with exact versions. The `shadcn-bootstrap-install` skill has the full page.

---

## Step 3: Update the JavaScript

- **ESM only.** Bootstrap 6's JavaScript is an ES module. A script tag needs `type="module"`; there is no `window.bootstrap` global from a classic script. Import what you use: `import { Dialog, Tooltip } from "bootstrap"`.
- **Client only.** It reads `document` at import, so in server-rendered apps load it in the browser (a client component, `onMounted`, `afterNextRender`).
- **Renamed plugins.** `Modal` is `Dialog`, `Offcanvas` is `Drawer`, `Dropdown` is `Menu`. `Alert`, `Button`, `Carousel`, `Collapse`, `Popover`, `ScrollSpy`, `Tab`, `Toast` and `Tooltip` keep their names. New: `Combobox`, `Datepicker`, `OtpInput`, `Range`, `Strength`, `NavOverflow`, `Toggler`.
- **Renamed attributes and events.** `data-bs-toggle="modal"` becomes `"dialog"`, `"offcanvas"` becomes `"drawer"`, `"dropdown"` becomes `"menu"`; the same for `data-bs-dismiss`. Events follow the plugin name: `show.bs.modal` is `show.bs.dialog`, `hidden.bs.offcanvas` is `hidden.bs.drawer`.
- **Tooltips and popovers start themselves.** Bootstrap 6 creates them on first hover, focus or click of a `[data-bs-toggle="tooltip"]` or `[data-bs-toggle="popover"]`, so delete the Bootstrap 5 loop that called `new bootstrap.Tooltip(el)` for each one.

---

## Step 4: Rename components

### Buttons, alerts, badges

Variants are a style class plus a `theme-*` class.

| Bootstrap 5 | Bootstrap 6 |
| --- | --- |
| `btn btn-primary` | `btn btn-solid theme-primary` |
| `btn btn-secondary` | `btn btn-solid theme-secondary` |
| `btn btn-danger` | `btn btn-solid theme-danger` |
| `btn btn-outline-primary` | `btn btn-outline` (shadcn's outline is neutral; add `theme-primary` for a colored one) |
| `btn btn-link` | `btn btn-link` |
| (none) | `btn btn-text` (shadcn's ghost), `btn btn-subtle` |
| `alert alert-danger` | `alert theme-danger` (shadcn-bootstrap adds `alert-title`, `alert-description`) |
| `badge text-bg-primary`, `badge bg-danger` | `badge theme-primary`, `badge theme-danger` |
| `text-bg-*` on any element | `theme-*` on a Bootstrap component |

### Forms

| Bootstrap 5 | Bootstrap 6 |
| --- | --- |
| `<div class="form-check"><input class="form-check-input" type="checkbox">…` | `<input class="check" type="checkbox">` next to its `<label class="form-label">`; no wrapper |
| `form-check-input` with `type="radio"` | `<input class="radio" type="radio">` |
| `<div class="form-check form-switch"><input class="form-check-input" role="switch">…` | `<div class="switch"><input type="checkbox" role="switch"></div>` |
| `<select class="form-select">` | `<select class="form-control">` |
| `form-control`, `form-label`, `form-text`, `input-group`, `form-floating` | Same names |
| `form-range` | `form-range`, now with a range plugin (`Range`); shadcn-bootstrap's Slider is built on it |

### Overlays and menus

| Bootstrap 5 | Bootstrap 6 |
| --- | --- |
| `.modal > .modal-dialog > .modal-content > .modal-header/.modal-body/.modal-footer` | `<dialog class="dialog" id="…">` with `.dialog-header`, `.dialog-title`, `.dialog-body`, `.dialog-footer` directly inside; `btn-close` with `data-bs-dismiss="dialog"` |
| `modal-sm`, `modal-lg`, `modal-xl`, `modal-fullscreen`, `modal-dialog-scrollable` | `dialog-sm`, `dialog-lg`, `dialog-xl`, `dialog-fullscreen`, `dialog-scrollable` on the `<dialog>` |
| `.offcanvas.offcanvas-end` | `<dialog class="drawer drawer-end">` with `.drawer-header`, `.drawer-title`, `.drawer-body`, `.drawer-footer` (`drawer-start`, `drawer-top`, `drawer-bottom`) |
| `.dropdown > button[data-bs-toggle=dropdown] + ul.dropdown-menu > li > a.dropdown-item` | `.dropdown-menu > button[data-bs-toggle=menu] + .menu[role=menu] > .menu-item[role=menuitem]` |
| `dropdown-divider`, `dropdown-header` | `hr.menu-divider`, `.menu-header` |

**Watch the `.dropdown-menu` collision.** In Bootstrap 5 `.dropdown-menu` was the list of items. In shadcn-bootstrap it's the wrapper around the trigger and the `.menu` (it uses `display: contents`). Rename the old list to `.menu` before adding the new wrapper, or the items lose their styling. Items must be direct children of `.menu`: Bootstrap 6's keyboard navigation only looks there, so drop the `<li>` wrappers.

The rest (`card`, `accordion`, `list-group`, `nav`, `nav-tabs`, `navbar`, `breadcrumb`, `pagination`, `progress`, `spinner-border`, `toast`, `table`, `tooltip`, `popover`, `carousel`) keep their names. Check modifiers on them in Step 7.

---

## Step 5: Rename utilities and grid classes

Responsive variants are a prefix, not an infix, and the colon is escaped in CSS (`.md\:d-flex`).

| Bootstrap 5 | Bootstrap 6 |
| --- | --- |
| `col-md-6`, `col-lg-4` | `md:col-6`, `lg:col-4` |
| `d-md-flex`, `d-lg-none` | `md:d-flex`, `lg:d-none` |
| `navbar-expand-lg` | `lg:navbar-expand` |
| `text-muted`, `text-body-secondary` | `fg-3` |
| `text-body-tertiary` | `fg-4` |
| `text-primary`, `text-danger` | `fg-primary`, `fg-danger` |
| `bg-body-secondary`, `bg-body-tertiary`, `bg-light` | `bg-2`, `bg-3` (shadcn's `--muted` and `--accent`) |
| `bg-primary-subtle` | `bg-subtle-primary` |
| `fs-1` to `fs-6`, `display-*`, `lead` | `fs-xs`, `fs-sm`, `fs-md`, `fs-lg`, `fs-xl`, `fs-2xl` to `fs-6xl` (or `text-xs` to `text-6xl`) |
| `small` | `small` or `text-sm` |
| `ratio ratio-16x9` | `ratio-16x9` |

Spacing (`m*`, `p*`, `gap-*`), `d-*`, flex and alignment utilities, `w-100`, `text-center`, `rounded`, `shadow-*` and `visually-hidden` keep their names, but Bootstrap 6's spacing scale has more steps. Compare sizes after converting, not numbers.

---

## Step 6: Replace Sass customization with tokens

Bootstrap 6's Sass uses modules: `@import "bootstrap/scss/bootstrap"` becomes `@use "bootstrap/scss/bootstrap" with (…)`, and many Bootstrap 5 variables are gone.

With shadcn-bootstrap you usually don't need Sass at all. Delete the color and radius overrides and set shadcn's CSS tokens after shadcn-bootstrap loads; the bridge maps them onto Bootstrap's `--bs-*` variables:

| Bootstrap 5 Sass | shadcn token |
| --- | --- |
| `$primary` | `--primary` (with `--primary-foreground` for text on it) |
| `$body-bg`, `$body-color` | `--background`, `--foreground` |
| `$secondary` | `--secondary` |
| `$danger` | `--destructive` |
| `$border-color` | `--border` |
| `$input-border-color` | `--input` |
| `$border-radius` | `--radius` |

```css
:root {
  --primary: light-dark(oklch(0.546 0.245 262.881), oklch(0.623 0.214 259.815));
  --primary-foreground: oklch(0.97 0.014 254.604);
  --radius: 0.75rem;
}
```

Colors are `light-dark(light, dark)`, so one value covers both modes; `light-dark()` only accepts colors. Dark mode stays Bootstrap's `data-bs-theme="dark"`. For base colors, accents and scoped themes, use the `shadcn-bootstrap-theming` skill.

Keep Sass only for what tokens can't express (for example, removing utilities you don't use from `$utilities`).

---

## Step 7: Check every class name

A class that doesn't exist does nothing and raises no error. Before keeping one, confirm it's in the installed CSS:

```sh
grep -cE '\.form-select[ ,{.:]' node_modules/bootstrap/dist/css/bootstrap.css   # 0: renamed
grep -cE '\.md\\:col-6[ ,{.:]' node_modules/bootstrap/dist/css/bootstrap.css    # 2: exists
grep -oE '\.fg-[a-z0-9-]+' node_modules/bootstrap/dist/css/bootstrap.css | sort -u
```

To list leftovers across the project:

```sh
grep -rnoE '\b(btn-(primary|secondary|success|danger|warning|info|light|dark)|btn-outline-[a-z]+|alert-(primary|danger|success|warning|info)|text-bg-[a-z]+|form-check[a-z-]*|form-switch|form-select|modal[a-z-]*|offcanvas[a-z-]*|dropdown-(item|divider|header|toggle)|text-muted|text-body-[a-z]+|bg-body-[a-z]+|fs-[1-6]|display-[1-6]|(col|d|navbar-expand)-(sm|md|lg|xl|xxl)[a-z0-9-]*)\b' src
```

---

## Step 8: Verify

1. The leftover search in Step 7 returns nothing, and no file imports `@popperjs/core` or uses `window.bootstrap`.
2. Every dialog, drawer, menu, tooltip, popover, collapse and tab opens and closes, by mouse and keyboard. If nothing responds, Bootstrap's JavaScript isn't loaded as a module on the client, or a `data-bs-toggle` still has a Bootstrap 5 value.
3. Pages look right in light and dark mode (`data-bs-theme` on `<html>`) and at each breakpoint; a layout that stays stacked usually means a `col-md-*` was missed.
4. The browser console shows no errors from Bootstrap's JavaScript.

To adopt shadcn-style components in React, Next.js, Vue or Angular next, follow the matching framework skill and `shadcn-bootstrap-components`.
