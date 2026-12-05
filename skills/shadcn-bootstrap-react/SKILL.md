---
name: shadcn-bootstrap-react
description: Set up shadcn-bootstrap, an unofficial community port of shadcn/ui for Bootstrap 6, in a React app built with Vite. Covers installing Bootstrap 6 and shadcn-bootstrap from npm, the @/ path alias, importing the CSS in order in src/main.tsx, loading Bootstrap's JavaScript, copying components into src/components/ui/, using them like shadcn/ui, and a dark mode toggle. Use when adding shadcn-bootstrap to a React or Vite project, using <Button variant="outline"> or <Card> on Bootstrap 6 in React, wiring Bootstrap's JS into a React SPA, or when React components render unstyled or data-bs-toggle does nothing. For server rendering use the Next.js skill.
guide: /docs/frameworks/react/
---

# shadcn-bootstrap with React (Vite)

shadcn-bootstrap is an unofficial community port of shadcn/ui for Bootstrap 6. Its React components keep shadcn's API (`variant`, `size`, `asChild`, `buttonVariants()`, `data-slot`) and render Bootstrap 6 classes; shadcn-bootstrap's CSS supplies the look and Bootstrap's JavaScript supplies behavior through `data-bs-*` attributes. This skill covers a client-rendered Vite app. For Next.js, use `shadcn-bootstrap-next`.

The components target **React 19** (ref as a prop, no `forwardRef`; `<Context value>`; `React.use`).

## Workflow

- [ ] Step 1: Create the app and install
- [ ] Step 2: Add the `@/` alias
- [ ] Step 3: Import CSS and JavaScript
- [ ] Step 4: Add components
- [ ] Step 5: Use components
- [ ] Step 6: Add a dark mode toggle
- [ ] Step 7: Verify

---

## Step 1: Create the app and install

Skip the first command in an existing app.

```sh
npm create vite@latest my-app -- --template react-ts
cd my-app
npm install --save-exact bootstrap@6.0.0-alpha.2 shadcn-bootstrap
```

Both packages are pre-1.0, so keep exact versions. Bootstrap's peer dependencies (`@floating-ui/dom`, `vanilla-calendar-pro`) are installed with it by npm 7+.

---

## Step 2: Add the `@/` alias

The components import `cn` from `@/lib/utils` and each other from `@/components/ui/<name>`. Point `@` at `src`:

`vite.config.ts`:

```ts
import path from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
});
```

Add the same mapping to `compilerOptions` in `tsconfig.json` and `tsconfig.app.json` (install `@types/node` if `node:path` doesn't type-check):

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": { "@/*": ["./src/*"] }
  }
}
```

---

## Step 3: Import CSS and JavaScript

In `src/main.tsx`, import Bootstrap's CSS first, then shadcn-bootstrap, then Bootstrap's JavaScript. Without server rendering, Bootstrap can load at the top level. It handles clicks, focus and hover from `document`, so `data-bs-toggle`, `data-bs-dismiss` and similar attributes work in everything React renders later. A few Bootstrap plugins (OTP input, range, Combobox, nav overflow) only scan the page once, when it loads. The components built on one (Input OTP, Combobox's control, Carousel, Calendar) start it themselves when they mount; for markup you write by hand, call the plugin's `getOrCreateInstance()` after it renders.

```tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "shadcn-bootstrap";
import "bootstrap";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
```

`import "shadcn-bootstrap"` loads the bundle (tokens, bridge and the CSS of every component in the version you installed). If you would rather own the CSS files, copy `node_modules/shadcn-bootstrap/dist/css/tokens.css` and `bridge.css` to `src/styles/`, plus each component's `<name>.css` from `dist/registry/<name>/` into `src/styles/components/`, and import them in that order instead of the bundle:

```tsx
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles/tokens.css";
import "./styles/bridge.css";
import "./styles/components/index.css"; // @import "./button.css"; and so on
```

That is the layout the planned `npx shadcn-bootstrap init` will write. Remove the Vite template's `index.css` import if its styles fight the tokens.

---

## Step 4: Add components

The CLI (`npx shadcn-bootstrap add button card input label`) is planned, not available yet. Until it ships, copy by hand from the package:

```sh
mkdir -p src/components/ui src/lib
cp node_modules/shadcn-bootstrap/dist/registry/lib/utils.ts src/lib/utils.ts
for c in button card input label; do
  cp node_modules/shadcn-bootstrap/dist/registry/$c/react/*.tsx src/components/ui/
done
```

Copy each component's `registryDependencies` too (listed in `dist/registry/<name>/<name>.json`). Only components in the version you installed are in the package; `ls node_modules/shadcn-bootstrap/dist/registry` shows them. See `shadcn-bootstrap-components` for dependencies, props and behavior.

---

## Step 5: Use components

`src/App.tsx`:

```tsx
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function App() {
  return (
    <Card style={{ width: "22rem" }}>
      <CardHeader>
        <CardTitle>Create project</CardTitle>
        <CardDescription>Deploy your new project in one click.</CardDescription>
      </CardHeader>
      <CardContent>
        <Label htmlFor="name">Name</Label>
        <Input id="name" placeholder="Name of your project" />
      </CardContent>
      <CardFooter className="justify-content-between">
        <Button variant="outline">Cancel</Button>
        <Button>Deploy</Button>
      </CardFooter>
    </Card>
  );
}
```

`className` accepts Bootstrap 6 utilities (`justify-content-between`, `gap-3`, `md:d-flex`), not Tailwind classes. Every docs component page shows its examples in the **React / Next.js** tab.

---

## Step 6: Add a dark mode toggle

Tokens follow the OS by default. A toggle only sets Bootstrap's `data-bs-theme` on `<html>` and remembers the choice.

`src/components/mode-toggle.tsx`:

```tsx
import { Button } from "@/components/ui/button";

export function ModeToggle() {
  function toggle() {
    const root = document.documentElement;
    const current = root.getAttribute("data-bs-theme") ??
      (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-bs-theme", next);
    localStorage.setItem("color-mode", next);
  }

  return (
    <Button variant="outline" onClick={toggle}>
      Toggle dark mode
    </Button>
  );
}
```

To restore the saved mode without a flash, add this to `index.html`'s `<head>`, before the module script:

```html
<script>try{const m=localStorage.getItem("color-mode");if(m)document.documentElement.setAttribute("data-bs-theme",m)}catch(e){}</script>
```

---

## Step 7: Verify

1. `npm run dev` and open the app. The Deploy button is a flat near-black fill and Cancel an outline button; if they look like stock Bootstrap, check the CSS order in `main.tsx`.
2. `npx tsc -b` (or `npm run build`) passes, which confirms the `@/` alias resolves in both Vite and TypeScript.
3. A `data-bs-toggle="collapse"` button opens its target, so Bootstrap's JavaScript is running.
4. The toggle switches light and dark, and a reload keeps the choice without a flash.
5. Tab through the card: inputs and buttons show the 3px focus ring.
