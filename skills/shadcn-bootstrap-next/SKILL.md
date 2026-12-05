---
name: shadcn-bootstrap-next
description: Set up shadcn-bootstrap, an unofficial community port of shadcn/ui for Bootstrap 6, in a Next.js App Router project. Covers installing Bootstrap 6 and shadcn-bootstrap, importing the CSS in order in app/layout.tsx, loading Bootstrap's ESM JavaScript from a client component after hydration, copying components into components/ui/, server versus client components, and a dark mode toggle that avoids a flash. Use when adding shadcn-bootstrap or Bootstrap 6 to Next.js, using shadcn-style components with server rendering, fixing "document is not defined" from Bootstrap's JS, or when data-bs-toggle does nothing in a Next.js app.
guide: /docs/frameworks/next/
---

# shadcn-bootstrap with Next.js (App Router)

shadcn-bootstrap is an unofficial community port of shadcn/ui for Bootstrap 6. Components work like shadcn/ui (`<Button variant="outline">`, `<Card>`), render Bootstrap 6 classes, and get their look from shadcn-bootstrap's CSS. Behavior comes from Bootstrap's JavaScript, which is ESM and reads `document`, so it must load in the browser only.

The components are the same `.tsx` files as the React (Vite) setup and target **React 19**, which the App Router already uses.

## Workflow

- [ ] Step 1: Create the app and install
- [ ] Step 2: Import the CSS in the root layout
- [ ] Step 3: Load Bootstrap's JavaScript on the client
- [ ] Step 4: Add components
- [ ] Step 5: Use components from server and client components
- [ ] Step 6: Add a dark mode toggle
- [ ] Step 7: Verify

---

## Step 1: Create the app and install

Skip the first command in an existing app. Tailwind is not needed.

```sh
npx create-next-app@latest my-app --typescript --app --no-tailwind
cd my-app
npm install --save-exact bootstrap@6.0.0-alpha.2 shadcn-bootstrap
```

`create-next-app` sets up the `@/*` alias the components rely on (`@/lib/utils`, `@/components/ui/<name>`). Check `paths` in `tsconfig.json`: it maps `@/*` to `./*`, or to `./src/*` with a `src/` directory.

---

## Step 2: Import the CSS in the root layout

Bootstrap first, then shadcn-bootstrap. Order matters: the bridge overrides Bootstrap's own `:root` variables, so it has to come later.

`app/layout.tsx`:

```tsx
import type { Metadata } from "next";
import "bootstrap/dist/css/bootstrap.min.css";
import "shadcn-bootstrap";
import { BootstrapClient } from "./bootstrap-client";

export const metadata: Metadata = { title: "My app" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{const m=localStorage.getItem("color-mode");if(m)document.documentElement.setAttribute("data-bs-theme",m)}catch(e){}` }} />
      </head>
      <body>
        {children}
        <BootstrapClient />
      </body>
    </html>
  );
}
```

- `import "shadcn-bootstrap"` loads the bundle: tokens, bridge and the CSS of every component in the version you installed.
- To own the CSS instead, copy `node_modules/shadcn-bootstrap/dist/css/tokens.css` and `bridge.css` into `styles/`, each component's `dist/registry/<name>/<name>.css` into `styles/components/` (with an `index.css` that `@import`s them), and replace the bundle import with `@/styles/tokens.css`, `@/styles/bridge.css`, `@/styles/components/index.css`, in that order. That is the layout the planned `npx shadcn-bootstrap init` will write.
- The inline script applies a saved color mode before first paint; `suppressHydrationWarning` stops React warning that it changed `<html>`.
- Remove `app/globals.css` rules from the template that set colors or fonts, or they will fight the tokens.

---

## Step 3: Load Bootstrap's JavaScript on the client

Import it from a client component after hydration. It handles clicks, focus and hover from `document`, so `data-bs-toggle`, `data-bs-dismiss` and similar attributes then work in every server and client component. A few Bootstrap plugins (OTP input, range, Combobox, nav overflow) only scan the page once, when it loads. The components built on one (Input OTP, Combobox's control, Carousel, Calendar) start it themselves when they mount; for markup you write by hand, call the plugin's `getOrCreateInstance()` after it renders.

`app/bootstrap-client.tsx`:

```tsx
"use client";

import { useEffect } from "react";

export function BootstrapClient() {
  useEffect(() => {
    import("bootstrap");
  }, []);
  return null;
}
```

Never `import "bootstrap"` at the top of a server component or the layout: it reads `document` and fails during server rendering. To drive a component from code, import inside an effect or event handler: `const { Dialog } = await import("bootstrap"); Dialog.getOrCreateInstance("#my-dialog").show();`.

---

## Step 4: Add components

The CLI (`npx shadcn-bootstrap add button card input label`) is planned, not available yet. Until it ships, copy from the package (prefix the targets with `src/` if your alias maps to `./src/*`):

```sh
mkdir -p components/ui lib
cp node_modules/shadcn-bootstrap/dist/registry/lib/utils.ts lib/utils.ts
for c in button card input label; do
  cp node_modules/shadcn-bootstrap/dist/registry/$c/react/*.tsx components/ui/
done
```

Also copy every name in each component's `registryDependencies` (`dist/registry/<name>/<name>.json`). Only components in the version you installed are in the package. See `shadcn-bootstrap-components`.

---

## Step 5: Use components from server and client components

Most components are plain function components. The ones that keep state or context (Dialog, Tabs, Select, Toggle, Checkbox and others) start with `"use client"`, so server components can still import and render all of them.

`app/page.tsx`:

```tsx
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function Page() {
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

Event handlers (`onClick`, `onCheckedChange`, `onValueChange`) need a client component, as in any App Router project. Use `<Button asChild><Link href="/docs">Docs</Link></Button>` to style a `next/link` as a button.

---

## Step 6: Add a dark mode toggle

`components/mode-toggle.tsx`:

```tsx
"use client";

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

The head script from Step 2 restores the choice on the next visit. With no saved choice the page follows the OS.

---

## Step 7: Verify

1. `npm run dev`: no "document is not defined" error in the terminal, no hydration warning in the browser console.
2. The page shows shadcn styling (flat near-black primary button, outline Cancel). Stock Bootstrap styling means the CSS order in `app/layout.tsx` is wrong.
3. A `data-bs-toggle="collapse"` or Dialog trigger works after the page hydrates.
4. The toggle switches modes, and a hard reload keeps the choice with no flash of the other mode.
5. `npm run build` succeeds, which also type-checks the copied components.
