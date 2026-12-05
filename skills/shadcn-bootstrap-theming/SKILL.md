---
name: shadcn-bootstrap-theming
description: Customize the look of shadcn-bootstrap, an unofficial community port of shadcn/ui for Bootstrap 6. Covers shadcn's tokens in tokens.css (light-dark() color pairs and --radius), the bridge that maps them onto Bootstrap's --bs-* variables, the five base color theme files, accent colors and radius from the theme generator, adding a theme color such as warning, scoped themes with [data-sb-theme], and dark mode with data-bs-theme plus a toggle that respects the OS preference. Use when changing the primary color, brand colors, radius, base color (zinc, slate, stone, neutral, gray), adding a color, theming part of a page, adding dark mode or a light/dark toggle, fixing a flash of the wrong mode, or when Bootstrap's own variables don't follow the shadcn tokens.
guide: /docs/theming/
---

# Theme shadcn-bootstrap

shadcn-bootstrap is an unofficial community port of shadcn/ui for Bootstrap 6. Theming works in three layers:

1. **Tokens** (`tokens.css`): shadcn's variable names, `--background`, `--foreground`, `--primary`, `--primary-foreground`, `--secondary`, `--muted`, `--muted-foreground`, `--accent`, `--destructive`, `--border`, `--input`, `--ring`, `--radius`, `--chart-1` to `--chart-5` and the `--sidebar-*` set. Each color is `light-dark(<light>, <dark>)`.
2. **Bridge** (`bridge.css`): maps the tokens onto Bootstrap 6's `--bs-*` variables (`--bs-bg-body`, `--bs-fg-3`, `--bs-border-color`, `--bs-radius-1` to `-9`, `--bs-focus-ring-*`, `--bs-primary-*`, `--bs-danger-*`…), so even Bootstrap components you haven't added CSS for follow.
3. **Components**: read the tokens directly.

So you change tokens, never `--bs-*` values one by one. All three are in the bundle (`shadcn-bootstrap.min.css`).

## Workflow

- [ ] Step 1: Pick the approach
- [ ] Step 2: Override tokens
- [ ] Step 3: Switch the base color
- [ ] Step 4: Use the theme generator for accent and radius
- [ ] Step 5: Add a theme color
- [ ] Step 6: Scope a theme to part of a page
- [ ] Step 7: Set up dark mode
- [ ] Step 8: Verify

---

## Step 1: Pick the approach

| Goal | Do |
| --- | --- |
| Tweak one or two tokens | Override them after shadcn-bootstrap loads (Step 2) |
| Another neutral palette | Load a base color theme file (Step 3) |
| Brand accent and radius | Generate a block at `/themes/` (Step 4) |
| A color Bootstrap uses but shadcn lacks | Map new tokens onto `--bs-<color>-*` (Step 5) |
| Different theme in one region | `[data-sb-theme]` (Step 6) |

If you copied `tokens.css` into your project (the planned `init` will do this), edit that file directly instead of overriding.

---

## Step 2: Override tokens

Load your overrides **after** shadcn-bootstrap. Every component and the bridge read the tokens, so one change restyles everything:

```css
:root {
  --primary: light-dark(oklch(0.546 0.245 262.881), oklch(0.623 0.214 259.815));
  --primary-foreground: oklch(0.97 0.014 254.604);
  --ring: var(--primary);
  --radius: 1rem;
}
```

- Keep surface and foreground pairs together: `--primary` with `--primary-foreground`, `--card` with `--card-foreground`, and so on.
- `light-dark()` only accepts colors. Never wrap `--radius` or any length or percentage in it.
- The shipped tokens sit in `@layer custom`, so an unlayered `:root` block like this one wins regardless of specificity.
- `--radius` drives Bootstrap's whole `--bs-radius-1` to `--bs-radius-9` scale through the bridge (buttons and inputs use `--radius` minus 2px, cards `--radius` plus 4px).

---

## Step 3: Switch the base color

Five base colors ship as theme files: **zinc** (default), **slate**, **stone**, **neutral** and **gray**. Each only sets token values, so load it after the bundle:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/shadcn-bootstrap@<version>/dist/css/themes/slate.css">
```

```css
@import "shadcn-bootstrap";
@import "shadcn-bootstrap/themes/slate.css";
```

Use the version you installed (`npm view shadcn-bootstrap version`) in CDN URLs.

---

## Step 4: Use the theme generator for accent and radius

The docs' theme generator at `/themes/` combines a base color, an accent (`default`, `blue`, `green`, `orange`, `red`, `rose`, `violet`, `yellow`) and a radius (`0`, `0.3`, `0.5`, `0.625`, `0.75` or `1` rem) and previews the result live. An accent replaces `--primary`, `--primary-foreground`, `--ring` and the matching `--sidebar-*` tokens.

Copy its output and either save it as your `tokens.css` or paste it after the shadcn-bootstrap bundle. The output starts with Bootstrap's layer-order statement and wraps `:root` in `@layer custom`, exactly like the shipped files; the generator and the build share one source, so it matches byte for byte.

---

## Step 5: Add a theme color

Bootstrap 6 components accept `.theme-*` classes. To give one a shadcn-style color, add tokens and map them onto Bootstrap's variables for that theme:

```css
:root {
  --warning: light-dark(oklch(0.769 0.188 70.08), oklch(0.828 0.189 84.429));
  --warning-foreground: oklch(0.279 0.077 45.635);

  --bs-warning-bg: var(--warning);
  --bs-warning-contrast: var(--warning-foreground);
  --bs-warning-fg: light-dark(oklch(0.555 0.163 48.998), var(--warning));
  --bs-warning-bg-subtle: color-mix(in oklch, var(--warning) 15%, var(--background));
  --bs-warning-border: color-mix(in oklch, var(--warning) 50%, var(--background));
  --bs-warning-focus-ring: color-mix(in oklch, var(--warning) 50%, transparent);
}
```

```html
<button class="btn btn-solid theme-warning">Warning</button>
<span class="badge theme-warning">Pending</span>
```

The bridge already maps `primary`, `secondary` and `danger` (shadcn's `--destructive`). Check the `--bs-<color>-*` names in `node_modules/bootstrap/dist/css/bootstrap.css` before adding more.

---

## Step 6: Scope a theme to part of a page

Put tokens on an element with a `data-sb-theme` attribute. The bridge's selector is `:root, :host, [data-sb-theme]`, so it re-applies inside that element and Bootstrap's `--bs-*` variables pick up the new values for that subtree only:

```css
[data-sb-theme="rose"] {
  --primary: light-dark(oklch(0.586 0.253 17.585), oklch(0.645 0.246 16.439));
  --primary-foreground: oklch(0.969 0.015 12.422);
  --ring: var(--primary);
}
```

```html
<div class="card p-4" data-sb-theme="rose">
  <button class="btn btn-solid theme-primary">Rose</button>
</div>
```

Without the attribute, tokens set on a nested element change the components that read them directly but not the `--bs-*` values computed at `:root`.

---

## Step 7: Set up dark mode

Every color token has a light and a dark value. Bootstrap 6 sets `color-scheme: light dark` on the root, so by default the page follows the operating system. No `.dark` class is involved.

Force a mode with Bootstrap's `data-bs-theme` attribute: on `<html>` for the page, or on any element for its subtree (`<div data-bs-theme="dark">`).

A toggle only sets `data-bs-theme` on `<html>` and remembers the choice. Start from the OS preference so the first click always flips what the user sees:

```js
const root = document.documentElement;
const current = root.getAttribute("data-bs-theme") ??
  (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
const next = current === "dark" ? "light" : "dark";
root.setAttribute("data-bs-theme", next);
try { localStorage.setItem("color-mode", next); } catch {}
```

To avoid a flash of the wrong mode, apply the saved value in an inline script in `<head>`, before any CSS:

```html
<script>try{const m=localStorage.getItem("color-mode");if(m)document.documentElement.setAttribute("data-bs-theme",m)}catch(e){}</script>
```

With no saved value the attribute stays unset and the OS decides. The framework skills show the toggle as a React, Vue and Angular component; in Next.js add `suppressHydrationWarning` to `<html>`.

---

## Step 8: Verify

1. Change `--primary` and confirm buttons, checked checkboxes and switches, focus rings and links all follow. Anything still blue or stock means the override loads too early, or a component sets the value outside the tokens.
2. View the page in light and dark (OS setting, then `data-bs-theme`). Both values of every overridden color should read well.
3. In a `[data-sb-theme]` region, check that Bootstrap-only parts (borders, focus rings) follow the scoped tokens too.
4. Reload after toggling: the saved mode applies with no flash.
5. Use the browser's computed styles to confirm `--bs-primary-bg` resolves to your `--primary`.
