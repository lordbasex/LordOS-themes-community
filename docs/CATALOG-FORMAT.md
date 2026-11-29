# Proposal: the signed catalog of community styles

**Status: a proposal, not built.** Today a community style reaches LordOS only as a `.zip` the person downloads and
installs (Settings → Appearance → Install from a File…). This document proposes how Settings could list and install the
styles of this repository by itself. Nothing here is implemented in LordOS yet; building it needs the maintainer's
approval and a security review (it is a new way for code to reach a session).

## Goals

- Settings → Appearance shows the community styles with their name, author, licence, pictures and version, and installs
  one with a click, through the **same** path as a file: lord-server opens the `.zip`, the sandboxed `lord-themec` checks
  and builds it, the person confirms they trust its author. The catalog adds discovery and integrity, never privilege.
- LordOS trusts the catalog only because it is **signed** with a key LordOS ships (as the APT repository and the code
  manifest are), never because of where it was downloaded from.
- A style that is found to be harmful can be **withdrawn**: the catalog says so, and Settings stops offering it and warns
  whoever installed it.

## The files

Published next to this repository's releases (for example `https://lordos.org/themes/community/`):

- `catalog.json`: the list below.
- `catalog.json.sig`: a detached signature of `catalog.json`'s exact bytes, with the community-catalog key (a key of its
  own, not the release or APT key, kept with the other signing keys on the maintainer's machine; its public half ships
  in LordOS, like the code-manifest key).
- `<id>-<version>.zip` and its pictures, each named by the catalog with its size and SHA-256.

## `catalog.json`

```json
{
  "format": 1,
  "kind": "lordos-community-themes",
  "repository": "lordbasex/LordOS-themes-community",
  "commit": "<the commit of this repository the catalog was made from>",
  "generated": "2026-11-28T00:00:00Z",
  "sequence": 1,
  "themes": [
    {
      "id": "celeste",
      "name": "Celeste",
      "description": "A screen frame with a side bar and drawers that slide out of its edges. …",
      "author": "u/ExcuseOutside4981",
      "email": "",
      "organization": "",
      "credits": "Adapted for LordOS by the LordOS team; inspired by Caelestia Shell (caelestia-dots/shell)",
      "license": "MIT",
      "version": "1.0.0",
      "minLordOS": "0.8.9.6.3",
      "capabilities": ["bluetooth", "sound", "battery", "brightness", "media", "notifications"],
      "reviewed": "2026-11-28",
      "status": "listed",
      "zip": { "url": "celeste-1.0.0.zip", "size": 87105, "sha256": "<64 hex>" },
      "manifestSha256": "<SHA-256 of the MANIFEST.json inside the zip>",
      "screenshots": [
        { "url": "celeste/dark.png", "w": 1280, "h": 720, "size": 980472, "sha256": "<64 hex>", "mode": "dark" },
        { "url": "celeste/light.png", "w": 1280, "h": 720, "size": 984391, "sha256": "<64 hex>", "mode": "light" }
      ],
      "texts": { "es": { "name": "Celeste", "description": "…" }, "pt": { "…": "…" } }
    }
  ],
  "withdrawn": [
    { "id": "example", "versions": ["1.0.0"], "why": "a short, plain reason shown to whoever installed it", "date": "2026-11-28" }
  ]
}
```

Rules, all checked by LordOS before anything is shown:

- `catalog.json` is read only after `catalog.json.sig` verifies with the shipped key; a catalog whose `sequence` is lower
  than the last one accepted is refused (no rollback to a catalog from before a withdrawal).
- Every field is data, checked the way `sdk/thememeta.js` checks `theme.json` (lengths, characters, an SPDX licence,
  versions of two to six numbers); unknown fields are dropped. `id` follows the community-theme rule
  (`[A-Za-z0-9_-]{1,26}`, never an official theme's id).
- `status` is `listed` or `hidden` (kept for those who installed it, not offered to others).
- A `.zip` or picture is used only when its size and SHA-256 are the catalog's; a `.zip` then goes through the same
  install as a file, and its `MANIFEST.json` must hash to `manifestSha256` and name the same id, version and author.
- `capabilities` must equal the `theme.json` capabilities in the zip; Settings shows them before the install.
- `withdrawn`: an installed style with that id and one of those versions is marked failed with `why` (as LordOS's
  watchdog marks one), so it isn't run again, and Settings says why.

## How it would be made

A `tools/catalog.mjs` here, like LordOS-themes-official's, would write `catalog.json` from each folder's `theme.json`, the
built `dist/*.zip` and the screenshots, and `--check` would fail while either is out of date. Signing happens only on the
maintainer's machine (`tools/release/` in LordOS), never in CI.

## What it never does

- It never runs a style without the person's confirmation, never installs or updates one by itself, and never gives a
  catalog style more than a style installed from a file gets.
- It never fetches code from anywhere but the URLs the signed catalog names, with their SHA-256.
