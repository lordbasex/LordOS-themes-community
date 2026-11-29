# LordOS-themes-community

Desktop styles for [LordOS](https://lordos.org) made by its community. Each one draws the whole desktop (bars, Dock or
taskbar, menus, window frames) as a React app that LordOS's own engine paints, and runs as a **community theme**: LordOS
builds it from its source and runs it in an isolated realm with a restricted API (it can't reach your files, the
terminal, passwords, administrator actions or the network's settings; it only reads the system models its `theme.json`
declares). LordOS's own styles (Flow, Classic, Workspaces, Luna) are in
[LordOS-themes-official](https://github.com/lordbasex/LordOS-themes-official).

| Dark and light | Style | Id | Version |
|---|---|---|---|
| <a href="celeste/"><img src="celeste/screenshots/dark.png" width="220" alt="Celeste, dark mode"></a> <a href="celeste/"><img src="celeste/screenshots/light.png" width="220" alt="Celeste, light mode"></a> | **[Celeste](celeste/)**<br>A screen frame with a side bar and drawers that slide out of its edges. Adapted for LordOS by the LordOS team; inspired by Caelestia Shell. | `celeste` | 1.0.1 (LordOS 0.8.9.6.3 or later) |
| <a href="meridian/"><img src="meridian/screenshots/dark.png" width="220" alt="Meridian, dark mode"></a> <a href="meridian/"><img src="meridian/screenshots/light.png" width="220" alt="Meridian, light mode"></a> | **[Meridian](meridian/)**<br>A dock-free desktop: one floating island at the top with the launcher, minimized windows, now playing and quick settings. Adapted for LordOS by the LordOS team. | `meridian` | 1.1.2 (LordOS 0.8.9.6.2 or later) |

More styles are coming: each one is published here once its author agrees and it has passed review.

Every style here passes [lordos-theme-kit](https://github.com/lordbasex/lordos-theme-kit)'s checks (the same static
checks LordOS runs when it installs one) and was reviewed by the LordOS team, but it is **not** made or signed by LordOS:
Settings marks it "Community · unofficial" and asks you once to trust its author.

## Install a style in LordOS

1. Get its `.zip`: from this repository's releases, or build it yourself (below).
2. In LordOS, open **Settings → Appearance → Install from a File…** and choose the `.zip`. LordOS checks it and builds it
   itself, in a sandbox; a prebuilt bundle is never taken from an archive.
3. Confirm that you trust its author, then apply it in **Desktop style**.

If a style misbehaves, LordOS's watchdog takes it off by itself, and **Ctrl+Alt+Shift+Backspace** always brings Flow back.
From LordOS 0.8.9.6.3 (in development), Settings → Appearance also lists these styles from LordOS's signed catalog
([lordos.org/themes](https://lordos.org/themes/)), so they install with one click ([its format](docs/CATALOG-FORMAT.md)).

## Build the .zip

```sh
git clone https://github.com/lordbasex/lordos-theme-kit ../lordos-theme-kit   # or LORDOS_THEME_KIT=<its clone>
node tools/build.mjs            # every style → dist/<id>-<version>.zip and .sha256
node tools/build.mjs celeste    # one
npm test                        # the styles' own model tests
```

The archive holds the style's source only (one folder named after its id, a `MANIFEST.json` with every file's SHA-256,
fixed timestamps: the same files always give the same bytes), never its screenshots.

## Contribute a style

Send a pull request with a folder of your own: see [CONTRIBUTING.md](CONTRIBUTING.md). In short: a licence that lets us
publish it (MIT or compatible), your name in `theme.json`, `check.mjs` passing, and dark and light screenshots.

## Credits

- **Celeste**: by u/ExcuseOutside4981 (Reddit), MIT. Adapted for LordOS by the LordOS team; inspired by Caelestia Shell
  ([caelestia-dots/shell](https://github.com/caelestia-dots/shell)).
- **Meridian**: by TarsiusDev, MIT. Adapted for LordOS by the LordOS team from lordbasex/LordOS#275, with the author's
  agreement.

## License

Each style keeps its own licence and authors (its folder's `LICENSE`, `README.md` and `PROVENANCE.md`); this repository's
own files are MIT ([LICENSE](LICENSE)). The LordOS name, logo and Lumo are covered by the
[trademark policy](https://lordos.org/legal/trademark/).
