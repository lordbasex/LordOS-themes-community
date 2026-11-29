// QuickSettings.jsx — TarsiusDev's Control Center, within what a community theme may do: it changes only appearance
// (dark mode, transparency, the accent: Meridian's teal or one of LordOS's) and reads the battery and what plays (its
// capabilities). Wi-Fi, Bluetooth, volume and brightness belong to LordOS: their status items in the island and
// Settings change them, never a community theme. Session actions go through LordOS (Restart… and Shut Down… ask).
import { View, Text, settings, session, launchApp, useBattery, useNowPlaying, BatteryGlyph, themeOptionPatch, t } from '@lordos/sdk';
import { useState } from 'react';
import { Panel } from './Panel.jsx';

const ID = 'meridian';

function Tile({ k, on, label, sub, onClick }) {
  const [hover, setHover] = useState(false);
  return (
    <View onClick={onClick} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} accessibilityLabel={label}
      style={{ flex: 1, minHeight: 52, paddingHorizontal: 12, paddingVertical: 8, gap: 2, justifyContent: 'center', borderRadius: k.controlRadius,
        backgroundColor: on ? k.container : hover ? k.hover : k.pill }}>
      <Text style={{ fontSize: 13, fontWeight: 600, textAlign: 'start', color: on ? k.onContainer : k.text }}>{label}</Text>
      <Text style={{ fontSize: 11, textAlign: 'start', color: on ? k.onContainer : k.textDim }}>{sub}</Text>
    </View>
  );
}

function Swatch({ k, color, on, label, onClick }) {
  return (
    <View onClick={onClick} accessibilityLabel={label}
      style={{ width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center', border: `2px solid ${on ? k.text : 'transparent'}` }}>
      <View style={{ width: 18, height: 18, borderRadius: 9, backgroundColor: color }} />
    </View>
  );
}

function Action({ k, label, onClick }) {
  const [hover, setHover] = useState(false);
  return (
    <View onClick={onClick} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{ height: 30, paddingHorizontal: 10, borderRadius: 15, justifyContent: 'center', backgroundColor: hover ? k.hover : k.pill }}>
      <Text style={{ fontSize: 12, fontWeight: 500, color: k.text, whiteSpace: 'nowrap' }}>{label}</Text>
    </View>
  );
}

export function QuickSettings({ k, d, s, onClose }) {
  const dark = s.mode === 'dark';
  const glass = s.effects !== false;
  const own = (s.themeOptions?.[ID]?.accent || 'teal') !== 'system';
  const bat = useBattery();
  const pct = bat?.hasBattery && bat.percent >= 0 ? Math.round(bat.percent) : null;
  const media = useNowPlaying();
  const on = (b) => (b ? t('theme-meridian.quick.on') : t('theme-meridian.quick.off'));
  const setAccent = (name) => settings.set(name ? { accent: name, ...themeOptionPatch(s, ID, 'accent', 'system') } : themeOptionPatch(s, ID, 'accent', 'teal'));
  const accents = k.accents;     // LordOS's accent names (tokens.js)
  // the action first, then the panel closes: on LordOS 0.8.9.6.2 session.lock() renders the shell at once, and a panel
  // closing in that same render is refused to the theme (its nodes go while the theme's click is still running)
  const run = (fn) => () => { fn(); onClose(); };
  const names = { azul: t('theme-meridian.accent.azul'), violeta: t('theme-meridian.accent.violeta'), rosa: t('theme-meridian.accent.rosa'),
    naranja: t('theme-meridian.accent.naranja'), verde: t('theme-meridian.accent.verde'), grafito: t('theme-meridian.accent.grafito') };
  return (
    <Panel k={k} d={d} width={360} onClose={onClose}>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Tile k={k} on={dark} label={t('shell.cc.dark')} sub={on(dark)} onClick={() => settings.set({ mode: dark ? 'light' : 'dark' })} />
        <Tile k={k} on={glass} label={t('shell.cc.effects')} sub={on(glass)} onClick={() => settings.set({ effects: !glass })} />
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 8, borderRadius: k.controlRadius, backgroundColor: k.pill }}>
        <Text style={{ flex: 1, fontSize: 13, fontWeight: 600, textAlign: 'start', color: k.text }}>{t('shell.cc.accent')}</Text>
        <Swatch k={k} color={dark ? '#4FD1C5' : '#0F766E'} on={own} label={t('theme-meridian.accent.teal')} onClick={() => setAccent(null)} />
        {Object.keys(accents).map((n) => <Swatch key={n} k={k} color={accents[n]} on={!own && s.accent === n} label={names[n]} onClick={() => setAccent(n)} />)}
      </View>
      <View style={{ paddingHorizontal: 12, paddingVertical: 10, gap: 2, borderRadius: k.controlRadius, backgroundColor: media?.title ? k.container : k.pill }}>
        <Text style={{ fontSize: 11, fontWeight: 600, textAlign: 'start', color: media?.title ? k.onContainer : k.textDim }}>{t('shell.widgets.nowplaying.name')}</Text>
        <Text style={{ fontSize: 13, fontWeight: 600, textAlign: 'start', whiteSpace: 'nowrap', textOverflow: 'ellipsis', color: media?.title ? k.onContainer : k.text }}>
          {media?.title || t('shell.celeste.media.none')}
        </Text>
        {media?.artist ? <Text style={{ fontSize: 11, textAlign: 'start', color: k.onContainer }}>{media.artist}</Text> : null}
      </View>
      {pct !== null ? (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 4 }}>
          <BatteryGlyph percent={pct} charging={!!bat.charging} color={k.text} width={22} />
          <Text style={{ flex: 1, fontSize: 12, textAlign: 'start', color: k.textDim }}>
            {bat.charging ? t('theme-meridian.quick.batteryCharging', { n: pct }) : t('theme-meridian.island.percent', { n: pct })}
          </Text>
        </View>
      ) : null}
      <View style={{ height: 1, backgroundColor: k.separator }} />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
        <Action k={k} label={t('shell.menu.settings')} onClick={run(() => launchApp('settings'))} />
        <Action k={k} label={t('shell.menu.lock')} onClick={run(() => session.lock())} />
        <Action k={k} label={t('shell.menu.logout')} onClick={run(() => session.quit())} />
        {session.canPower() ? <Action k={k} label={t('shell.menu.restart')} onClick={run(() => session.restart())} /> : null}
        {session.canPower() ? <Action k={k} label={t('shell.menu.shutdown')} onClick={run(() => session.shutdown())} /> : null}
      </View>
    </Panel>
  );
}
