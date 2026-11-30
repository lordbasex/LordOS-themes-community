// Island.jsx — Meridian's floating island at the top centre of a display (TarsiusDev's "island" menu bar). From the
// start: Apps, the minimized windows; in the middle what is playing, or the focused window (its title opens the open
// windows, the ≡ next to it the app's menus); at the end the privacy indicators, LordOS's status items, the battery
// and the clock (Quick Settings). The row mirrors by itself in a right-to-left language.
//
// The island is as wide as its content: a full-width row that lets clicks through (pointerEvents 'box-none') centres
// it, so nothing measures text. Only the clock's text renders every minute.
import {
  View, Text, PrivacyIndicators, StatusItems, useClock, formatTime, getApp, appName, windowTitle, windowIcon,
  appMenuItems, windowMenuItems, useMenusWithSpeech, systemMenuItems, ownMenusWindow, useLinuxMenuRow, useNowPlaying, useBattery, BatteryGlyph, wm, t,
} from '@lordos/sdk';
import { useState } from 'react';
import { Menu } from './Menu.jsx';

export const ISLAND_TOP = 8;
export const ISLAND_H = 40;
const PILL_H = 28;

function Pill({ k, onClick, on, label, children, style }) {
  const [hover, setHover] = useState(false);
  return (
    <View accessibilityLabel={label} onClick={onClick} onMouseDown={(e) => e.stopPropagation()}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{ height: PILL_H, flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 10, borderRadius: PILL_H / 2,
        backgroundColor: on ? k.container : hover ? k.hover : 'transparent', ...style }}>
      {children}
    </View>
  );
}

// four rounded squares: the launcher (drawn, nothing to mirror or translate)
function GridGlyph({ color }) {
  const sq = { width: 5, height: 5, borderRadius: 1.5, borderWidth: 1.4, borderColor: color };
  return (
    <View style={{ width: 13, height: 13, flexDirection: 'row', flexWrap: 'wrap', gap: 3, direction: 'ltr' }}>
      <View style={sq} /><View style={sq} /><View style={sq} /><View style={sq} />
    </View>
  );
}
function MenuGlyph({ color }) {
  const bar = { width: 12, height: 1.6, borderRadius: 1, backgroundColor: color };
  return <View style={{ width: 12, height: 10, justifyContent: 'space-between' }}><View style={bar} /><View style={bar} /><View style={bar} /></View>;
}
function NoteGlyph({ color }) {
  return (
    <View style={{ width: 12, height: 13, direction: 'ltr' }}>
      <View style={{ position: 'absolute', left: 6, top: 0, width: 1.8, height: 10, backgroundColor: color }} />
      <View style={{ position: 'absolute', left: 6, top: 0, width: 5, height: 3, borderTopRightRadius: 2, backgroundColor: color }} />
      <View style={{ position: 'absolute', left: 1, top: 7.5, width: 6.5, height: 5, borderRadius: 3, backgroundColor: color }} />
    </View>
  );
}

function Clock({ k }) {
  const text = useClock((d) => formatTime(d), 1000);
  return <Text style={{ fontSize: 12, fontWeight: 600, color: k.text, whiteSpace: 'nowrap' }}>{text}</Text>;
}

function Battery({ k }) {
  const bat = useBattery();      // null without the "battery" capability or without a battery
  const pct = bat?.hasBattery && bat.percent >= 0 ? Math.round(bat.percent) : null;
  if (pct === null) return null;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
      <BatteryGlyph percent={pct} charging={!!bat.charging} color={k.text} width={20} />
      <Text style={{ fontSize: 11, fontWeight: 600, color: k.text }}>{t('theme-meridian.island.percent', { n: pct })}</Text>
    </View>
  );
}

export function Island({ k, d, active, windows, focused, open, onApps, onQuick, onWindows }) {
  const [menu, setMenu] = useState(null);
  const media = useNowPlaying();    // what a LordOS player plays (the "media" capability), read only
  const menus = useMenusWithSpeech(active ? focused : null) || [];
  const front = active && focused ? windows.find((w) => w.id === focused && !w.minimized) : null;
  const app = front ? getApp(front.id) : null;
  // (LordOS 0.8.9.6.3) a Linux app's menus are in its own window: ≡ shows LordOS's window menu for it, unless the
  // person brought LordOS's menus back for that app (the window menu's "Show LordOS's menu row in this app")
  const rowShown = useLinuxMenuRow(front);
  const linuxOnly = !!front && ownMenusWindow(front) && !rowShown;
  const Icon = front ? windowIcon(front) : null;
  const minimized = active ? windows.filter((w) => w.minimized) : [];
  const playing = !!(media && media.playing && media.title);
  // the app's menus in one list: the app's own items, each of its menus as a section, then the window's
  const appItems = linuxOnly ? systemMenuItems(front.id, { flavor: 'windows' }) : front ? [
    ...(app ? [{ label: appName(app), submenu: appMenuItems(front.id) }] : []),
    ...menus.map((m) => ({ label: m.label, submenu: m.items })),
    { label: windowTitle(front), submenu: windowMenuItems(front.id) },
  ] : [];
  const cx = d.x + d.w / 2;
  return (
    <View style={{ position: 'absolute', left: d.x, top: d.y + ISLAND_TOP, width: d.w, height: ISLAND_H, alignItems: 'center', pointerEvents: 'box-none' }}>
      <View onMouseDown={(e) => e.stopPropagation()}
        style={{ height: ISLAND_H, maxWidth: d.w - 32, flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 6,
          borderRadius: ISLAND_H / 2, backgroundColor: k.islandBg, backdropFilter: k.blur ? `blur(${k.blur}px)` : undefined,
          border: `1px solid ${playing ? k.accent : k.islandBorder}`, boxShadow: k.shadow }}>
        <Pill k={k} on={open === 'launcher'} onClick={onApps} label={t('shell.menu.apps')} style={{ backgroundColor: open === 'launcher' ? k.container : k.pill }}>
          <GridGlyph color={open === 'launcher' ? k.onContainer : k.text} />
          <Text style={{ fontSize: 12, fontWeight: 600, color: open === 'launcher' ? k.onContainer : k.text }}>{t('shell.menu.apps')}</Text>
        </Pill>
        {minimized.map((w) => {
          const MIcon = windowIcon(w);
          return (
            <Pill key={w.id} k={k} onClick={() => wm.focus(w.id)} label={t('theme-meridian.island.restore', { title: windowTitle(w) })}
              style={{ width: PILL_H, paddingHorizontal: 0, justifyContent: 'center', backgroundColor: k.pill }}>
              {MIcon ? <MIcon size={16} /> : <Text style={{ fontSize: 11, color: k.text }}>{windowTitle(w).slice(0, 1)}</Text>}
            </Pill>
          );
        })}
        {playing ? (
          <Pill k={k} on onClick={onWindows} label={t('shell.widgets.nowplaying.name')} style={{ maxWidth: 320 }}>
            <NoteGlyph color={k.onContainer} />
            <Text style={{ fontSize: 11.5, fontWeight: 600, color: k.onContainer, whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
              {media.artist ? t('theme-meridian.island.track', { title: media.title, artist: media.artist }) : media.title}
            </Text>
          </Pill>
        ) : (
          <Pill k={k} on={open === 'windows'} onClick={onWindows} label={t('shell.cast.windows')} style={{ maxWidth: 360 }}>
            {Icon ? <Icon size={16} /> : null}
            <Text style={{ fontSize: 12, fontWeight: 600, color: open === 'windows' ? k.onContainer : k.text, whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
              {front ? windowTitle(front) : t('theme-meridian.theme.name')}
            </Text>
          </Pill>
        )}
        {front ? (
          <Pill k={k} onClick={(e) => setMenu({ x: e.x })} label={t('theme-meridian.island.appMenus')} style={{ width: PILL_H, paddingHorizontal: 0, justifyContent: 'center' }}>
            <MenuGlyph color={k.text} />
          </Pill>
        ) : null}
        <PrivacyIndicators />
        <Pill k={k} on={open === 'quick'} onClick={onQuick} label={t('shell.shortcuts.quickSettings')} style={{ backgroundColor: open === 'quick' ? k.container : k.pill }}>
          <StatusItems color={k.text} height={PILL_H} />
          <Battery k={k} />
          <Clock k={k} />
        </Pill>
      </View>
      {menu && <Menu t={k} at={{ x: menu.x ?? cx, y: d.y + ISLAND_TOP + ISLAND_H + 6 }} items={appItems} onClose={() => setMenu(null)} />}
    </View>
  );
}
