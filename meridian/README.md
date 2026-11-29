# Meridian

A dock-free LordOS desktop style by **TarsiusDev** (MIT): one floating island at the top of each display holds the
launcher, the minimized windows, the focused window and its app's menus, what is playing, LordOS's status items, the
battery and the clock. Windows get the whole display below it.

Adapted for LordOS by the LordOS team: rewritten for LordOS's real SDK from TarsiusDev's submission
(lordbasex/LordOS#275), keeping its layout, palette, shapes, wallpapers and texts; published here with the author's
agreement.

For LordOS 0.8.9.6.3 or later, installed as a community theme (Settings → Appearance → Install from a File…).

| Dark | Light |
|---|---|
| ![Dark mode: the island at the top, Text Editor and Calculator over Meridian's dark wallpaper](screenshots/dark.png) | ![Light mode: the island at the top, Text Editor and Calculator over Meridian's light wallpaper](screenshots/light.png) |

- **Island** (`components/Island.jsx`): Apps · minimized windows · the focused window (click: the open windows) · ≡
  (the app's menus; for a Linux app, whose menus are in its own window, LordOS's window menu) · privacy indicators,
  status items, battery, clock (click: Quick Settings). It turns into a
  "now playing" pill, outlined in the accent, while a LordOS player plays.
- **Launcher**: search and a grid of every app; arrows (mirrored right to left), Enter, Escape; ❖ alone opens it.
- **Quick Settings**: Dark Mode, Transparency, the accent (Meridian's teal or LordOS's six), now playing, battery,
  Settings…, Lock Screen, Log Out, Restart…, Shut Down…. Wi-Fi, Bluetooth, volume and brightness are LordOS's to
  change (its status items and Settings), never a community theme's.
- **Options** (Settings → Appearance): the island's colour (teal / Appearance accent) and the wallpaper (Meridian's
  pictures / the person's own, per display).
- **Window menu** (1.2.0, LordOS 0.8.9.6.3's "Linux apps: one menu bar", `theme.json` `"windowMenu"`): ≡, a right click
  on a title bar and Alt+Space open it; a Linux app keeps only its own menus, and the menu's "Show LordOS's menu row
  in this app" brings LordOS's back into ≡ for that app.
- Capabilities it reads: `battery`, `media`.
- LordOS settings it follows (`theme.json` `supports`, LordOS 0.8.9.6.3): Transparency, the window buttons' side, the
  Window menu's tiling options and browsers' tabs in the title bar. It has no Dock, doesn't snap windows to the edges
  and keeps its own title bar size, so Settings doesn't offer those for it; the accent is its own option (above).
- Texts: `locales/<language>.json` (namespace `theme-meridian`) in all 35 LordOS languages, plus LordOS's own `shell.*`
  keys for the common words.

Checked with lordos-theme-kit 0.1.0 (`check`) and LordOS's `lord-themec`; screenshots taken headless.
