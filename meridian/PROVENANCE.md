# Provenance and credits: Meridian

LordOS's provenance rule: take ideas, never copy code unless its licence allows it, every condition is met and it is
credited here. GPL code is never copied into a theme LordOS distributes.

## Design

Meridian's design is TarsiusDev's (nzlpakaya@proton.me), submitted in lordbasex/LordOS#275 (2026-11-27): a desktop with
no Dock, one floating island at the top centre holding the launcher, the minimized windows, the focused window, what is
playing and the quick settings; a teal accent on cool slate surfaces; 12/10/18 px radii; light and dark pictures of
glass and stone.

## What was studied (ideas only, no code or art)

- The "island" that grows to show what is playing: an idea popularised by phone status areas (Apple's iPhone calls its
  version "Dynamic Island", Apple's name; Meridian doesn't use it).
- Material Design 3's public guidelines for tonal surfaces and "container / on-container" colour pairs (Google's
  design system, used as guidance; no Material Symbols, fonts or other Google assets are included).

## What was written new

- `index.jsx`, `components/Island.jsx`, `Launcher.jsx`, `QuickSettings.jsx`, `WindowsPanel.jsx`, `Panel.jsx` and
  `tokens.js`: written for LordOS's SDK from TarsiusDev's design and source (v1.0.0), which targeted an API LordOS
  doesn't have.

## Reused code

- `components/Window.jsx` and `components/Menu.jsx` start from lordos-theme-kit's template
  (https://github.com/lordbasex/lordos-theme-kit, MIT, Copyright (c) 2026 iPERFEX and the LordOS contributors), changed
  for Meridian (title bar height, accent outline, labels). The licence notice is in LICENSE.

## Images

- `assets/meridian-light.jpg`, `assets/meridian-dark.jpg` (1376 × 768, JPEG): TarsiusDev's wallpapers. Their embedded
  C2PA manifest says "Created by Google Generative AI" (digital source type: trainedAlgorithmicMedia), signed by Google
  LLC on 2026-11-26. Published by the author under the theme's MIT licence; AI-generated pictures may carry no
  copyright of their own in some countries.

## Fonts and icons

None: LordOS's own fonts and the glyphs drawn in the components.
