# Contributing a style

Thanks for making a desktop style for LordOS. A pull request adds **one folder** at the top of this repository, named
after the style's id, with its source exactly as LordOS installs it.

## What a style needs

1. **A licence that lets anyone install and share it: MIT, or one compatible with it** (Apache-2.0, BSD-2/3-Clause,
   ISC, MPL-2.0…), as an SPDX expression in `theme.json` `"license"` and the full text in `LICENSE`. GPL code is never
   copied into a style (LordOS's provenance rule): take ideas, never code, unless its licence allows it and it is
   credited in `PROVENANCE.md`.
2. **Its author** in `theme.json`: `"author"` (your name or handle, as you want it shown in Settings), and `"email"` and
   `"organization"` if you want them shown; `"community": true`, `"version"` (`1.0.0`) and `"minLordOS"` (the oldest
   LordOS it runs on). Its own name, never "Lord …" and no other product's or company's name.
3. **`PROVENANCE.md`**: where it comes from, what inspired it (with a link), what code or art it reuses and under which
   licence, and how the screenshots were taken. **`README.md`**: what it is, what it reads, what it can't do.
4. **lordos-theme-kit's check passes** with no errors:
   ```sh
   node ../lordos-theme-kit/scripts/check.mjs <id> --lordos <a LordOS checkout>
   ```
   It is what LordOS's `lord-themec` checks when someone installs the `.zip`: the manifest, the files and their sizes,
   only `react`, `@lordos/sdk` and `@lordos/apps` imports and only the names LordOS gives a community theme, no `eval`,
   network or remote URLs, every visible text through `t()` with its own `locales/<language>.json` (namespace
   `theme-<id>`; English, Spanish and Portuguese at least, LordOS's 35 languages ideally).
5. **Screenshots**, `screenshots/dark.png` and `screenshots/light.png` (about 1280 × 720), taken headless with the kit
   (`scripts/screenshot.sh <id> --lordos <checkout> --variants "en:dark en:light"`, which installs and runs it as a
   community theme) with an app window open and a demo identity: no real name, account, host name or machine.
   Optionally a gallery for lordos.org/themes/: `screenshots/dark-1.png` … and `light-1.png` … (up to 8 per mode,
   numbered from 1 with no gap, 1920 × 1080, each under 4 MB); the LordOS team takes them with LordOS's
   `server/tests/theme_gallery_headless.sh <folder> <out> en dark|light`, which runs the style in its restricted realm.
6. **`listing.json`**, its entry in the catalog of styles on lordos.org and in Settings → Appearance: `categories`
   (`familiar`, `productivity`, `minimal`, `retro`, `anime`), a `description` of at most 280 characters and one to five
   `points` of at most 90, in English at least (any other language you know is welcome). It stays in this repository
   (lordos-theme-kit never packages it). Before merging, the LordOS team adds every other language LordOS has, as
   `tools/themes-catalog.mjs build --release` requires.
7. **`node tools/build.mjs <id>` builds its `.zip`**, and you installed that `.zip` on a LordOS with Settings →
   Appearance → Install from a File… and used it for a while.

Then add its row to the table in `README.md` (dark and light pictures, name, one line, author, licence, id, version).

## Review

The LordOS team reviews every style by hand before it is merged: the code (what it reads, what it draws, how it
behaves when something fails), the provenance and the licence, the screenshots. A merged style can still be changed or
removed if a problem is found. Security problems: please read LordOS's
[`SECURITY.md`](https://github.com/lordbasex/LordOS/blob/main/SECURITY.md) and don't open a public issue.

## Changes to a style

Its author's pull requests first. Raise `"version"` with every change, keep `minLordOS` honest, and run the check and
the build again. Commits are in English and signed off (`git commit -s`, DCO).
