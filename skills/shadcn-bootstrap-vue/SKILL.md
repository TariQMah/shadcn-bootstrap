---
name: shadcn-bootstrap-vue
description: Set up shadcn-bootstrap, an unofficial community port of shadcn/ui for Bootstrap 6, in a Vue 3 app built with Vite or in Nuxt. Covers installing Bootstrap 6 and shadcn-bootstrap, importing the CSS in order, loading Bootstrap's JavaScript (a client-only plugin in Nuxt), copying single-file components into src/components/ui/<name>/, using them like shadcn-vue with v-model and as, and a dark mode toggle. Use when adding shadcn-bootstrap or Bootstrap 6 to a Vue, Vite or Nuxt project, using <Button variant="outline"> or <Switch v-model> on Bootstrap 6, wiring Bootstrap's JS into Vue or Nuxt, or when data-bs-toggle does nothing in a Vue app.
guide: /docs/frameworks/vue/
---

# shadcn-bootstrap with Vue (Vite) and Nuxt

shadcn-bootstrap is an unofficial community port of shadcn/ui for Bootstrap 6. Its Vue components are `<script setup>` single-file components used like shadcn-vue: `<Button variant="outline">`, `<Card>`, `v-model` on `<Input>`, `<Checkbox>` and `<Switch>`. They render Bootstrap 6 classes, shadcn-bootstrap's CSS supplies the look, and Bootstrap's JavaScript supplies behavior through `data-bs-*` attributes.

The components use `defineModel` and `useId`, so they need **Vue 3.5+**.

## Workflow

- [ ] Step 1: Create the app and install
- [ ] Step 2: Check the `@/` alias
- [ ] Step 3: Import CSS and JavaScript
- [ ] Step 4: Add components
- [ ] Step 5: Use components
- [ ] Step 6: Add a dark mode toggle
- [ ] Step 7 (Nuxt only): Register CSS and a client plugin
- [ ] Step 8: Verify

---

## Step 1: Create the app and install

Skip the first command in an existing app (choose TypeScript when asked).

```sh
npm create vue@latest my-app
cd my-app
npm install --save-exact bootstrap@6.0.0-alpha.2 shadcn-bootstrap
```

For Nuxt, run the install line in the Nuxt project and jump to Step 4, then Step 7.

---

## Step 2: Check the `@/` alias

The components import `cn` from `@/lib/utils` and each other from `@/components/ui/<name>`. `create-vue` already maps `@` to `src` in `vite.config.ts` and `tsconfig.app.json`. If your project doesn't, add both:

```ts
// vite.config.ts
import { fileURLToPath, URL } from "node:url";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [vue()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
});
```

```json
{ "compilerOptions": { "paths": { "@/*": ["./src/*"] } } }
```

Nuxt provides `@` itself, pointing at its source directory.

---

## Step 3: Import CSS and JavaScript

`src/main.ts`: Bootstrap's CSS, then shadcn-bootstrap, then Bootstrap's JavaScript.

```ts
import { createApp } from "vue";
import "bootstrap/dist/css/bootstrap.min.css";
import "shadcn-bootstrap";
import "bootstrap";
import App from "./App.vue";

createApp(App).mount("#app");
```

Bootstrap's JavaScript handles clicks, focus and hover from `document`, so `data-bs-toggle`, `data-bs-dismiss` and similar attributes work in everything Vue renders later. A few Bootstrap plugins (OTP input, range, Combobox, nav overflow) only scan the page once, when it loads. The components built on one (Input OTP, Combobox's control, Carousel, Calendar) start it themselves when they mount; for markup you write by hand, call the plugin's `getOrCreateInstance()` after it renders. Remove the template's `./assets/main.css` import if its colors fight the tokens.

`import "shadcn-bootstrap"` is the bundle (tokens, bridge, and the CSS of every component in the version you installed). To own the CSS instead, copy `node_modules/shadcn-bootstrap/dist/css/tokens.css` and `bridge.css` to `src/styles/`, component CSS from `dist/registry/<name>/<name>.css` to `src/styles/components/` (with an `index.css` that `@import`s them), and import `./styles/tokens.css`, `./styles/bridge.css`, `./styles/components/index.css` in that order. That is what the planned `npx shadcn-bootstrap init` will set up.

---

## Step 4: Add components

The CLI (`npx shadcn-bootstrap add button card input label`) is planned, not available yet. Copy by hand meanwhile. Each Vue component is a folder with its `.vue` files and an `index.ts` that exports them:

```sh
mkdir -p src/components/ui src/lib
cp node_modules/shadcn-bootstrap/dist/registry/lib/utils.ts src/lib/utils.ts
for c in button card input label; do
  mkdir -p src/components/ui/$c
  cp node_modules/shadcn-bootstrap/dist/registry/$c/vue/* src/components/ui/$c/
done
```

In Nuxt, use the directories your `@` alias resolves to (the source directory, `app/` in Nuxt 4). Copy each component's `registryDependencies` too (listed in `dist/registry/<name>/<name>.json`). See `shadcn-bootstrap-components`.

---

## Step 5: Use components

Import from the folder's `index.ts`, never from the `.vue` file directly:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const name = ref("");
</script>

<template>
  <Card style="width: 22rem">
    <CardHeader>
      <CardTitle>Create project</CardTitle>
      <CardDescription>Deploy your new project in one click.</CardDescription>
    </CardHeader>
    <CardContent>
      <Label for="name">Name</Label>
      <Input id="name" v-model="name" placeholder="Name of your project" />
    </CardContent>
    <CardFooter class="justify-content-between">
      <Button variant="outline">Cancel</Button>
      <Button>Deploy</Button>
    </CardFooter>
  </Card>
</template>
```

- `v-model` for controlled form controls; `default-checked` for an uncontrolled `<Checkbox>` or `<Switch>`, `default-value` for an uncontrolled `<Input>` or `<Textarea>` (a plain `value` attribute is cleared by the component's `v-model`).
- `as` replaces shadcn's `asChild`: `<Button as="a" href="/docs">Docs</Button>`, or `<DialogTrigger :as="Button" variant="outline">`.
- `class` takes Bootstrap 6 utilities (`gap-3`, `md:d-flex`), not Tailwind. Every docs component page has a **Vue** tab.

---

## Step 6: Add a dark mode toggle

`src/components/ModeToggle.vue`:

```vue
<script setup lang="ts">
import { Button } from "@/components/ui/button";

function toggle() {
  const root = document.documentElement;
  const current = root.getAttribute("data-bs-theme") ??
    (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  const next = current === "dark" ? "light" : "dark";
  root.setAttribute("data-bs-theme", next);
  localStorage.setItem("color-mode", next);
}
</script>

<template>
  <Button variant="outline" @click="toggle">Toggle dark mode</Button>
</template>
```

To restore the choice without a flash, add an inline script to `index.html`'s `<head>`: `try{const m=localStorage.getItem("color-mode");if(m)document.documentElement.setAttribute("data-bs-theme",m)}catch(e){}`.

---

## Step 7 (Nuxt only): Register CSS and a client plugin

`nuxt.config.ts`, Bootstrap first:

```ts
export default defineNuxtConfig({
  css: ["bootstrap/dist/css/bootstrap.min.css", "shadcn-bootstrap"],
});
```

With your own copies, list `~/assets/css/tokens.css`, `~/assets/css/bridge.css` and `~/assets/css/components/index.css` after Bootstrap instead of `"shadcn-bootstrap"`.

Bootstrap's JavaScript reads `document`, so load it from a client-only plugin, `plugins/bootstrap.client.ts`:

```ts
export default defineNuxtPlugin(async () => {
  await import("bootstrap");
});
```

Import components explicitly from `@/components/ui/<name>` as in Step 5. Put the no-flash script in `app.head.script` in `nuxt.config.ts` if you add a toggle.

---

## Step 8: Verify

1. `npm run dev`: the card shows shadcn styling. Stock Bootstrap styling means the CSS order is wrong.
2. Type in the input and confirm `name` updates (`v-model` works).
3. A `data-bs-toggle="collapse"` trigger opens its target, so Bootstrap's JavaScript runs. In Nuxt, there's no "document is not defined" error during server rendering.
4. `npm run build` (or `npx vue-tsc --noEmit`) passes, which confirms the `@/` alias.
5. The toggle switches modes and a reload keeps the choice.
