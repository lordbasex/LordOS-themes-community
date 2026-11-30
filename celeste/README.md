# Celeste

A frame around each display with rounded inner corners, a bar on its thick side (the launcher and Search, the desktops,
the running apps, the camera and microphone indicators, the apps' status items, Bluetooth, sound and battery at a
glance, the notifications, the clock and the session) and drawers that slide out of its edges: a dashboard on top
(the date, a calendar, CPU, memory and battery, what is playing, media and performance tabs), the app launcher at the
bottom ("=" a calculator, ">" the theme's actions), the session and a sidebar with the notifications at the end. Five
colour schemes, four frame surfaces, hover edges and six wallpaper change effects, in Settings → Appearance.

| | |
|---|---|
| Id | `celeste` |
| Author | **u/ExcuseOutside4981** (Reddit) |
| Credits | Adapted for LordOS by the LordOS team; inspired by Caelestia Shell ([caelestia-dots/shell](https://github.com/caelestia-dots/shell)) |
| License | MIT ([LICENSE](LICENSE)) |
| Version | 1.1.0, for LordOS 0.8.9.6.3 or later |
| Status | Community · unofficial: it runs with a community theme's restricted API |
| Wallpaper | Anime · Shooting stars (`anime-15-shooting-stars`, LordOS's wallpaper catalog), while you haven't chosen one; its 1080p copy is bundled (`assets/`) until Settings → Wallpaper downloads the catalog's |
| Reads | Bluetooth, sound, brightness, battery, what is playing, the notifications (`theme.json` `capabilities`) |

| Dark | Light |
|---|---|
| ![Dark mode: Text Editor and Calculator over Shooting stars](screenshots/dark.png) | ![Light mode: Text Editor and Calculator over Shooting stars](screenshots/light.png) |

## Install

Download `celeste-1.1.0.zip` (from this repository's releases, or build it: `node tools/build.mjs celeste`), then in
LordOS open **Settings → Appearance → Install from a File…**, choose it, confirm that you trust its author, and apply it.
**Ctrl+Alt+Shift+Backspace** always brings Flow back.

LordOS settings it follows (`theme.json` `supports`, LordOS 0.8.9.6.3): the accent, Transparency, the window buttons'
size and side, the Window menu's tiling options, edge snapping and browsers' tabs in the title bar. It has no Dock,
menu bar or Control Center, so Settings doesn't offer those for it.

Window menu (1.1.0, LordOS 0.8.9.6.3's "Linux apps: one menu bar", `theme.json` `"windowMenu"`): a Linux app keeps only
its own menus, with no strip of LordOS's under its title bar; the app's icon with a small ▾ in the title bar, a right
click on the title and Alt+Space open LordOS's window menu (Restore, Move, Size, Snap, another display, Always on Top,
Close), whose "Show LordOS's menu row in this app" brings the strip back for that app. LordOS's own apps keep their strip.

## What it can't do as a community theme

Celeste shipped inside LordOS (0.8.9.5 to 0.8.9.6.2) with LordOS's whole API. As a community theme it gets only what
LordOS gives every community theme, so:

- It shows Bluetooth, Do Not Disturb, Night Light, the volume and the brightness but doesn't change them: its tiles
  and levels open Settings (at its first page). The media controls are LordOS's own tile.
- No Wi-Fi icon: LordOS gives a community theme the Wi-Fi tile's functions but not the network's state.
- The notifications are plain text: a click opens the app that sent them; their buttons, removing them and clearing
  the list are LordOS's banners' and Settings'.
- The launcher's calculator shows its result but doesn't copy it (no clipboard).
- A part that fails takes the whole theme off (LordOS's watchdog brings Flow back): there are no error boundaries.

See [PROVENANCE.md](PROVENANCE.md) for where it comes from.
