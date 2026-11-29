// tokens.js — the colours and shapes of Meridian (design: TarsiusDev). The base keys (mode … inputBg) are the contract
// with the apps: every LordOS app reads them through useTheme(), isolated apps get them through the broker and Linux
// apps get the mode, the accent and the title-bar button order through the settings portal, so they must be plain JSON
// values (no functions). The keys after "Meridian's own" are read only by this theme's components.
//
// The palette is TarsiusDev's original one (a teal accent on cool slate surfaces, Material Design 3-style tonal
// containers); only its contrast was checked and the accent made to follow Settings when the person asks for it.
import { lordosWallpapers } from '@lordos/sdk';

// LordOS's accent names, so the person's choice in Settings → Appearance survives a switch of desktop style.
export const accents = {
  azul: '#3478f6',
  violeta: '#9b5de5',
  rosa: '#e5487f',
  naranja: '#f08c2e',
  verde: '#2fb171',
  grafito: '#7d7d85',
};

// Meridian's teal (light, dark) and its tonal container pair
const TEAL = { light: '#0F766E', dark: '#4FD1C5' };

// s: the settings; accentChoice: the theme option "accent" ('teal' | 'system')
export function makeTheme({ mode, accent, effects }, accentChoice = 'teal') {
  const dark = mode === 'dark';
  const glass = effects !== false;
  const own = accentChoice !== 'system';
  const acc = own ? (dark ? TEAL.dark : TEAL.light) : accents[accent] || accents.azul;
  return {
    // --- the contract with the apps ---
    mode: dark ? 'dark' : 'light',
    accent: acc,
    accents,
    wallpapers: lordosWallpapers,
    text: dark ? '#E8EEF2' : '#141C21',
    textDim: dark ? '#90A1AC' : '#516069',
    windowBg: dark ? '#12181D' : '#FFFFFF',
    sidebarBg: dark ? '#182026' : '#F6F9FA',
    separator: dark ? '#26323B' : '#D7E1E6',
    hover: dark ? '#202B33' : '#EAEFF2',
    control: dark ? '#202B33' : '#EAEFF2',
    inputBg: dark ? '#202B33' : '#EAEFF2',
    scrollThumb: dark ? 'rgba(232,238,242,0.24)' : 'rgba(20,28,33,0.22)',
    // --- shapes of the shared controls (the author's: 12 window, 10 control, 18 menu) ---
    radius: 12,
    controlRadius: 10,
    controlRadiusSmall: 8,
    groupRadius: 12,
    menuRadius: 18,
    menuItemRadius: 10,
    menuHighlight: 'accent',
    popupBg: dark ? '#161E24' : '#F8FBFC',
    gtkButtons: ':minimize,maximize,close',
    // --- Meridian's own ---
    // text on an accent fill: the light teal needs white, the dark one a deep teal (both ≥ 4.5:1)
    onAccent: own ? (dark ? '#052E2B' : '#FFFFFF') : '#FFFFFF',
    // the tonal container (an "on" tile, the active launcher cell) and the text on it
    container: own ? (dark ? '#114B47' : '#CCFBF1') : (dark ? '#2A3540' : '#E1E8EC'),
    onContainer: own ? (dark ? '#CCFBF1' : '#042F2E') : (dark ? '#E8EEF2' : '#141C21'),
    titleBg: dark ? '#182026' : '#F6F9FA',
    windowBorder: dark ? '#33414C' : '#C5D2D9',
    islandBg: dark ? (glass ? 'rgba(22,30,36,0.86)' : '#161E24') : (glass ? 'rgba(248,251,252,0.88)' : '#F8FBFC'),
    islandBorder: dark ? '#26323B' : '#D7E1E6',
    pill: dark ? '#202B33' : '#EAEFF2',
    blur: glass ? 20 : 0,
    closeHover: '#B91C1C',            // white on it: 6.5:1
    shadow: dark ? '0 12px 32px rgba(0,0,0,0.55)' : '0 12px 32px rgba(20,28,33,0.18)',
    desktopBg: dark ? '#090D10' : '#E9EFF2',
  };
}
