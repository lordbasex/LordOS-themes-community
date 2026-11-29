# Celeste: provenance

LordOS's provenance rule: take ideas, never copy code unless its licence allows it, every condition is met and it is
credited here. GPL code is never copied into a theme LordOS distributes.

- **Author:** Reddit user **u/ExcuseOutside4981**, who made it as "LordOS-Caelestia" and handed its files to the LordOS
  team. Nothing else about the author is known; if you are the author and want another name or a link here, open an
  issue or a pull request.
- **Adapted for LordOS by the LordOS team** (iPERFEX and the LordOS contributors): written for LordOS's React SDK, shipped
  inside LordOS from 0.8.9.5 to 0.8.9.6.2 (as "Lord Celeste", then "Celeste"; in 0.8.9.6.2 it was wrongly credited to
  Federico Pereira), and ported to a community theme for LordOS 0.8.9.6.3, when it left LordOS for this repository.
- **License:** MIT ([LICENSE](LICENSE)).
- **Inspiration:** its layout (a frame around the display with a bar on one side and drawers that slide out of its
  edges) is inspired by [Caelestia Shell](https://github.com/caelestia-dots/shell) (caelestia-dots/shell, GPL-3.0). No
  code, text or assets come from it.
- **Shared code:** `components/Menu.jsx` starts from LordOS's Classic theme (`themes/classic/components/Menu.jsx` in
  lordbasex/LordOS, MIT, Copyright (c) 2026 iPERFEX and the LordOS contributors), changed for a community theme;
  `components/escape.js` is lordos-theme-kit's template (lordbasex/lordos-theme-kit, MIT, same copyright).
- **Art:** its glyphs are drawn in `components/Glyph.jsx`. Its default wallpaper is LordOS's catalog picture Anime ·
  Shooting stars (`anime-15-shooting-stars`, LordOS-wallpapers, AI-generated for LordOS, CC0): `assets/shooting-stars.jpg`
  (the catalog's 1920 × 1080 file, the same SHA-256) and its thumbnail are bundled so it shows before the catalog's copy
  is downloaded.
- **Translations:** its 35 languages (`locales/`) come from LordOS's own catalogs, where its texts were until 0.8.9.6.2.
- **Screenshots:** `screenshots/` are taken headless with lordos-theme-kit's `scripts/screenshot.sh` (the theme installed
  and run as a community theme, as LordOS runs it), with a demo identity: no real account, host name or machine shows.
