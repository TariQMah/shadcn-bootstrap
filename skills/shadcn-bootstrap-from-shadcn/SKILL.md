---
name: shadcn-bootstrap-from-shadcn
description: Convert shadcn/ui code (Radix UI plus Tailwind CSS) or examples copied from ui.shadcn.com into shadcn-bootstrap, an unofficial community port of shadcn/ui for Bootstrap 6. Covers mapping each component (all 66 are built; check catalog release vs installed version), API differences from the Radix versions (no open or onOpenChange, data-bs-* behavior, ComboboxControl for multiple values, placement on the trigger), and translating Tailwind utilities to Bootstrap 6 utilities (spacing steps, the md:d-flex style responsive prefix, fg-3 for muted text). Use when porting a shadcn/ui page, block or component to Bootstrap, replacing Tailwind classes with Bootstrap 6 classes, migrating from shadcn/ui or shadcn-vue to shadcn-bootstrap, or asking what the Bootstrap version of a shadcn component or Tailwind class is.
guide: /docs/components/
---

# Convert shadcn/ui code to shadcn-bootstrap

shadcn-bootstrap is an unofficial community port of shadcn/ui for Bootstrap 6. Components keep shadcn's names, parts and most props, so imports and JSX usually survive. What changes: Radix behavior becomes Bootstrap's JavaScript (`data-bs-*`), and Tailwind classes become Bootstrap 6 utilities. Bootstrap 6 (`6.0.0-alpha.2`) renamed many Bootstrap 5 classes, so check every class name against the installed CSS.

Set up the project first with the framework skill (`shadcn-bootstrap-react`, `-next`, `-vue`, `-angular`), then copy components with `shadcn-bootstrap-components`.

## Workflow

- [ ] Step 1: Inventory the shadcn code
- [ ] Step 2: Map each component and check it exists
- [ ] Step 3: Adjust component APIs
- [ ] Step 4: Translate Tailwind utilities
- [ ] Step 5: Replace raw token classes
- [ ] Step 6: Check every class name
- [ ] Step 7: Verify

---

## Step 1: Inventory the shadcn code

List every `@/components/ui/<name>` import, every Radix or third-party import (`@radix-ui/*`, `sonner`, `cmdk`, `react-day-picker`, `recharts`, `vaul`, `embla-carousel-react`, `input-otp`), and every `className`. Remove `tailwind-merge`, `class-variance-authority` and Tailwind itself only once nothing depends on them; shadcn-bootstrap's `cn()` in `lib/utils.ts` only joins classes.

---

## Step 2: Map each component and check it exists

The shadcn-bootstrap component has the same name as shadcn's. Check its status in `registry/catalog.json` (in the repo) or `node_modules/shadcn-bootstrap/dist/registry/catalog.json`: only `"status": "built"` components exist, and only those whose `release` is at or below your installed version are in your `node_modules`.

All 66 components are built in the repository, but not all ship in every npm version: each catalog entry's `release` is the first version that includes it. The first eight (button, badge, card, alert, input, label, checkbox, switch) are in `0.0.1`; the other 58 are marked for `0.1.0`. Check `release` against your installed version (`npm ls shadcn-bootstrap`) instead of assuming. If your installed version predates a component's `release`, keep the shadcn version, use Bootstrap 6 markup directly, or upgrade.

Third-party pieces:

| shadcn uses | shadcn-bootstrap |
| --- | --- |
| `sonner` (`toast()`) | `toast`: `<Toaster>` + `<Toast>` markup, shown with Bootstrap's `Toast.getOrCreateInstance(el).show()` |
| `vaul` (Drawer) | `drawer`, on Bootstrap's drawer plugin |
| `embla-carousel-react` | `carousel`, on Bootstrap's carousel |
| `input-otp` | `input-otp`, on Bootstrap's OTP input plugin |
| `react-hook-form` Form | `field` (`Field`, `FieldLabel`, `FieldDescription`, `FieldError`) with your own form library |
| `react-day-picker` (Calendar, Date Picker) | `calendar` and `date-picker`, on Bootstrap's datepicker plugin. Remove `react-day-picker` |
| `cmdk` (Command) | `command` is markup only, with no filtering or arrow-key navigation. Keep cmdk, or filter the list in your own state |
| `recharts` (Chart) | Keep it. `chart` only styles the container, tooltip and legend; point series fills at `var(--chart-1)` to `var(--chart-5)` |
| `react-resizable-panels` | Keep it if panels must be draggable. `resizable` is layout chrome only; handles do not drag yet |
| `@tanstack/react-table` (Data Table) | Keep it. `data-table` is the chrome around `table`; sorting, filtering and selection stay with your table library |

---

## Step 3: Adjust component APIs

Same as shadcn: `variant`, `size`, `asChild`, `buttonVariants()`, `className`, `data-slot`, React 19 refs; `onCheckedChange` on Checkbox and Switch; `value` / `defaultValue` / `onValueChange` on Tabs, Select, Accordion (`type="single" | "multiple"`) and DropdownMenuRadioGroup; `side` on Sheet.

Different, because Bootstrap's JavaScript owns the behavior:

- **Overlays** (Dialog, Alert Dialog, Sheet, Drawer): no `open` / `onOpenChange`. Triggers render `data-bs-toggle` and `data-bs-target="#<id>"`. To open from code, set `id` on the root (`<Dialog id="edit">`) and call `Dialog.getOrCreateInstance("#edit").show()` from `import("bootstrap")`.
- **Dropdown Menu**: placement and offset are Bootstrap options on the trigger (`<DropdownMenuTrigger data-bs-placement="bottom-end" data-bs-offset="0,4">`), not `align` / `sideOffset` on the content. Items must be direct children of `DropdownMenuContent`.
- **Tooltip**: content is plain text; `TooltipProvider` is accepted but does nothing.
- **Checkbox, Switch, Radio**: native `<input>` elements, so `checked`, `defaultChecked`, `name` and `required` behave like any input.
- **Slider**: one thumb on a native range input. `value`, `defaultValue` and `onValueChange` take a number, not shadcn's array: `defaultValue={[50]}` becomes `defaultValue={50}`.
- **Calendar, Date Picker**: `selected` / `defaultSelected` are arrays of ISO strings (`["2026-05-12"]`), not `Date` objects, and `mode="range"` takes two of them. There is no `onSelect`: listen for `change.bs.datepicker` on the element. Date Picker is one component, not a Popover around a Calendar.
- **Combobox**: single-select can keep a button trigger. Multiple selection, editable search and custom values use `ComboboxControl` + `ComboboxControlInput` (Bootstrap 6 Alpha 2 `.combobox-control`), not a chip input.
- **Chart**: no `config` prop and no Recharts wrapper. `ChartContainer`, `ChartTooltip` and `ChartLegend` are presentational.
- **Command**: static list, no `cmdk`. Filtering, the empty state and keyboard navigation between items are yours.
- **Resizable**: `direction` instead of `orientation`, panel sizes come from `--bs-resizable-panel-size`, and handles do not drag yet.
- **Data Table**: `DataTable`, `DataTableToolbar`, `DataTableColumnHeader` and `DataTablePagination` map props to classes. They hold no sorting, filtering or selection state.
- **Vue** (from shadcn-vue): `as` instead of `as-child`; `v-model` on form controls, with `default-checked` (Checkbox, Switch) or `default-value` (Input, Textarea) for uncontrolled ones.
- **Angular** (from spartan/ui or similar): `sb` prefix, directives on native elements (`<button sbButton>`, `<input sbInput>`), elements for composites (`<sb-card>`, `<sb-switch>`).

Every component needs Bootstrap's JavaScript loaded on the client for its `data-bs-*` behavior.

---

## Step 4: Translate Tailwind utilities

Bootstrap 6's spacing scale is not Tailwind's: step `n` is a different size. Convert by size, not by number.

| Size | Tailwind | Bootstrap 6 |
| --- | --- | --- |
| 0.25rem | `1` | `1` |
| 0.375rem | `1.5` | `2` |
| 0.5rem | `2` | `3` |
| 0.75rem | `3` | `4` |
| 1rem | `4` | `5` |
| 1.25rem | `5` | `6` |
| 1.5rem | `6` | `7` |
| 1.75rem | `7` | `8` |
| 2rem | `8` | `9` |
| 2.25rem | `9` | `10` |
| 2.5rem | `10` | `11` |
| 3rem | `12` | `12` |

So `gap-2` becomes `gap-3`, `p-6` becomes `p-7`, `mt-4` becomes `mt-5`. Larger values have no utility; use a style or your own CSS.

| Tailwind | Bootstrap 6 |
| --- | --- |
| `flex`, `inline-flex`, `grid`, `hidden`, `block` | `d-flex`, `d-inline-flex`, `d-grid`, `d-none`, `d-block` |
| `md:flex`, `lg:hidden` | `md:d-flex`, `lg:d-none` (prefix, not `d-md-flex`) |
| `flex-col`, `flex-wrap`, `flex-1`, `shrink-0` | `flex-column`, `flex-wrap`, `flex-fill`, `flex-shrink-0` |
| `items-center`, `justify-between` | `align-items-center`, `justify-content-between` |
| `space-y-4` | `d-flex flex-column gap-5` (or `vstack gap-5`) |
| `ml-auto`, `pl-2`, `mr-2` | `ms-auto`, `ps-3`, `me-3` (logical start/end) |
| `w-full`, `h-full`, `w-fit`, `min-w-0` | `w-100`, `h-100`, `w-fit`, `min-w-0` |
| `text-xs`, `text-sm`, `text-base`, `text-lg` | `text-xs`, `text-sm`, `text-md`, `text-lg` |
| `font-medium`, `font-semibold`, `font-bold` | `fw-medium`, `fw-semibold`, `fw-bold` |
| `leading-none`, `truncate`, `text-center`, `uppercase` | `lh-1`, `text-truncate`, `text-center`, `text-uppercase` |
| `border`, `border-t`, `border-b` | `border`, `border-top`, `border-bottom` |
| `rounded-full`, `shadow-xs`, `shadow-sm` | `rounded-circle` or `rounded-pill`, `shadow-xs`, `shadow-sm` |
| `sr-only`, `overflow-hidden`, `relative`, `absolute` | `visually-hidden`, `overflow-hidden`, `position-relative`, `position-absolute` |

Breakpoints are close but not identical: Bootstrap's `sm` is 576px (Tailwind 640px); `md` 768px, `lg` 1024px, `xl` 1280px and `2xl` 1536px match. Bootstrap's `rounded-*` utilities are fixed sizes that don't follow `--radius`; prefer the component classes, which do. Variant-state classes (`hover:`, `focus-visible:`, `data-[state=open]:`, `dark:`) have no utility equivalent: the component CSS already handles those states, so usually drop them.

---

## Step 5: Replace raw token classes

| Tailwind (shadcn tokens) | Bootstrap 6 |
| --- | --- |
| `text-muted-foreground` | `fg-3` |
| `text-foreground` | `fg-body` |
| `text-destructive` | `fg-danger` |
| `bg-background` | `bg-body` |
| `bg-muted` | `bg-2` |
| `bg-accent` | `bg-3` |
| `bg-primary text-primary-foreground` | a component (`<Button>`, `<Badge>`) or `theme-primary` on a Bootstrap component |
| `border-border`, `border-input` | `border` (the bridge points it at `--border`), `border-emphasized` |

These follow the bridge in `bridge.css` (`--bs-fg-3: var(--muted-foreground)`, `--bs-bg-2: var(--muted)`…). Anything without a utility can read a token directly: `style="color: var(--muted-foreground)"`.

---

## Step 6: Check every class name

Bootstrap 6 is alpha and renamed much of Bootstrap 5 (`.form-check` is `.check`/`.radio`, `.form-switch` is `.switch`, `.form-select` is `select.form-control`, `.modal` is `.dialog`, `.offcanvas` is `.drawer`, `.dropdown` is `.menu`, `.text-body-secondary` and `.text-muted` are `.fg-3`, `.btn-primary` is `.btn-solid.theme-primary`, and `fs-1` to `fs-6` are gone in favor of `fs-xs`, `fs-sm`, `fs-md`, `fs-lg`, `fs-xl`, `fs-2xl` up to `fs-6xl`). Before keeping a class, confirm it exists:

```sh
grep -E '^\s*\.fg-3 ?[,{]' node_modules/bootstrap/dist/css/bootstrap.css
grep -c 'md\\:d-flex' node_modules/bootstrap/dist/css/bootstrap.css
grep -n "gap" node_modules/bootstrap/scss/_utilities.scss | head
```

A class with no match does nothing. Remove it or replace it.

---

## Step 7: Verify

1. No `@radix-ui/*`, `class-variance-authority` or Tailwind classes remain (`grep -rnE 'class(Name)?="[^"]*(space-y|text-muted-foreground|bg-primary|justify-between)' src` as a quick check).
2. The page looks like the shadcn original side by side, in light and dark mode. Spacing that is one step too tight usually means a Tailwind number was copied unchanged.
3. Overlays, menus, tabs and selects open, close and respond to the keyboard; if not, Bootstrap's JavaScript isn't loaded on the client.
4. The build or type-check passes (no imports of components whose catalog `release` is newer than the installed package).
