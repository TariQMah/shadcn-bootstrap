---
name: shadcn-bootstrap-upgrade
description: Upgrade shadcn-bootstrap, an unofficial community port of shadcn/ui for Bootstrap 6, or the Bootstrap 6 alpha it runs on, in an existing project. Covers finding the installed versions, reading the changelog between them, checking the Bootstrap peer dependency, upgrading both packages with exact pins, updating jsDelivr URLs and SRI hashes, merging upstream changes into component files you copied and edited (a three-way merge with git merge-file against the old and new registry), picking up newly released components, and catching class names a new Bootstrap alpha renamed. Use when upgrading or updating shadcn-bootstrap or Bootstrap 6, bumping the CDN version, a component looks or behaves differently after an update, or asking what changed in a new shadcn-bootstrap release.
guide: /docs/changelog/
---

# Upgrade shadcn-bootstrap and Bootstrap 6

shadcn-bootstrap is an unofficial community port of shadcn/ui for Bootstrap 6. Both it and Bootstrap 6 are pre-release, so treat every upgrade as possibly breaking: before 1.0, a minor bump (`0.0.x` to `0.1.0`) can change markup, class names or component APIs, and each Bootstrap 6 alpha can rename classes.

What an upgrade touches depends on how the project uses shadcn-bootstrap:

| You use | What updates itself | What you update |
| --- | --- | --- |
| The CSS bundle from npm (`@import "shadcn-bootstrap"`) | All the CSS | Only the package versions |
| The CDN | Nothing | The version in each URL and its SRI hash |
| Component files copied into the project (`components/ui/…`) | The CSS they rely on | The files themselves: you own them, so merge upstream changes in |

## Workflow

- [ ] Step 1: Find the installed versions
- [ ] Step 2: Read what changed
- [ ] Step 3: Snapshot the old registry
- [ ] Step 4: Upgrade the packages
- [ ] Step 5: Update CDN URLs
- [ ] Step 6: Merge changes into copied components
- [ ] Step 7: Check for renamed Bootstrap classes
- [ ] Step 8: Verify

---

## Step 1: Find the installed versions

```sh
npm ls shadcn-bootstrap bootstrap
npm view shadcn-bootstrap version
npm view shadcn-bootstrap versions
grep -rnoE 'npm/(shadcn-bootstrap|bootstrap)@[0-9][^/"]*' --include=*.html --include=*.astro --include=*.php --include=*.erb .
```

Upgrade one package at a time if you can. If the new shadcn-bootstrap needs a new Bootstrap alpha, do both together.

---

## Step 2: Read what changed

Read every release between the installed version and the target, not only the latest: the [changelog](https://shadcn-bootstrap.vercel.app/docs/changelog/) or the GitHub releases of `achingachris/shadcn-bootstrap`. Note anything under breaking changes and any component you use by name.

Check which Bootstrap the target needs:

```sh
npm view shadcn-bootstrap@<target> peerDependencies
```

If that range needs a newer Bootstrap 6 alpha, also read Bootstrap's release notes for it: alphas rename and remove classes (Step 7).

---

## Step 3: Snapshot the old registry

Skip this if you never copied component files. Otherwise, keep a copy of the registry you copied from, before `npm install` replaces it. It is the common ancestor for the merge in Step 6.

```sh
mkdir -p .upgrade && cp -R node_modules/shadcn-bootstrap/dist/registry .upgrade/registry-old
```

If the old version is no longer in `node_modules`, unpack it from npm instead:

```sh
mkdir -p .upgrade/old && npm pack shadcn-bootstrap@<old> --pack-destination .upgrade/old
tar -xzf .upgrade/old/shadcn-bootstrap-<old>.tgz -C .upgrade/old && mv .upgrade/old/package/dist/registry .upgrade/registry-old
```

Add `.upgrade/` to `.gitignore`, or delete it when you're done.

---

## Step 4: Upgrade the packages

Pin exact versions, as at install:

```sh
npm install --save-exact shadcn-bootstrap@<target>
npm install --save-exact bootstrap@<bootstrap-version>   # only if the peer range changed
```

If you use the npm CSS bundle and copied no components, the CSS is now up to date. Go to Step 7.

---

## Step 5: Update CDN URLs

Change the version in every jsDelivr URL, for Bootstrap and for shadcn-bootstrap (the bundle, `tokens.css`, `bridge.css`, `themes/<base>.css`). Each changed file needs its new SRI hash from jsDelivr's package page (`https://www.jsdelivr.com/package/npm/shadcn-bootstrap`); an old `integrity` on a new URL makes the browser refuse the file. Never drop the version from a URL to "always get the latest".

---

## Step 6: Merge changes into copied components

The files in `components/ui/` (or `src/app/ui/` in Angular) are yours, and may hold your edits. For each one, merge what changed upstream between the old and new registry into your copy:

```sh
# git merge-file <your file> <old upstream> <new upstream>: writes the merge into your file
git merge-file components/ui/button.tsx \
  .upgrade/registry-old/button/react/button.tsx \
  node_modules/shadcn-bootstrap/dist/registry/button/react/button.tsx
```

- A file you never edited ends up identical to the new upstream file.
- Where both changed the same lines, `git merge-file` leaves conflict markers. Resolve them like a git conflict, keeping your intent and the new upstream markup.
- Vue components are in `vue/` (one folder per component), Angular in `angular/`, and React in `react/`. Do the same for `lib/utils.ts` against `registry/lib/utils.ts`, and for any component CSS you copied.
- Check each manifest (`registry/<name>/<name>.json`) for new `registryDependencies` and copy any you don't have yet.

To see whether you need to merge at all, compare the old and new upstream first:

```sh
diff -r .upgrade/registry-old node_modules/shadcn-bootstrap/dist/registry | head -50
```

New components appear in `node_modules/shadcn-bootstrap/dist/registry/catalog.json` with a `release` at or below the new version. Add them with the `shadcn-bootstrap-components` skill.

---

## Step 7: Check for renamed Bootstrap classes

After a Bootstrap alpha bump, a class it removed silently stops doing anything. Search your markup and templates for the class names you use, and confirm each one still exists:

```sh
grep -cE '\.btn-solid[ ,{.:]' node_modules/bootstrap/dist/css/bootstrap.css
```

The fastest list of what disappeared is a diff of the selectors between the two Bootstrap versions:

```sh
npm pack bootstrap@<old-bootstrap> --pack-destination .upgrade && tar -xzf .upgrade/bootstrap-<old-bootstrap>.tgz -C .upgrade
diff <(grep -oE '\.[a-z][a-z0-9\\:-]*' .upgrade/package/dist/css/bootstrap.css | sort -u) \
     <(grep -oE '\.[a-z][a-z0-9\\:-]*' node_modules/bootstrap/dist/css/bootstrap.css | sort -u) | grep '^<'
```

Also check `data-bs-*` values and JavaScript imports against `node_modules/bootstrap/js/src/index.ts`, and your token overrides against the new `node_modules/shadcn-bootstrap/dist/css/tokens.css` (a token can be renamed or added).

---

## Step 8: Verify

1. The project's build and type-check pass.
2. No conflict markers remain: `grep -rn '^<<<<<<<\|^>>>>>>>' components src`.
3. Each page that uses a changed component looks right in light and dark mode, side by side with the previous version if you can.
4. Overlays, menus, tabs, selects and date pickers still open and work by keyboard; the browser console shows no Bootstrap errors.
5. `package.json` holds exact versions (no `^`), CDN URLs have versions and matching SRI hashes, and `.upgrade/` is deleted or ignored.
