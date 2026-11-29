// Launcher.jsx — TarsiusDev's top-anchored launcher: a search field and a grid of the apps (useLauncherApps: LordOS,
// Linux, Flatpak and web apps). Arrows move the selection (mirrored in a right-to-left language, where the grid's
// first cell is at the right), Enter opens, Escape clears then closes.
import { View, Text, ScrollView, SearchField, useLauncherApps, launchApp, appName, direction, t } from '@lordos/sdk';
import { useState } from 'react';
import { Panel } from './Panel.jsx';

const COLS = 5;
const CELL_W = 92;
const CELL_H = 92;
const GAP = 8;

export function Launcher({ k, d, onClose }) {
  const all = useLauncherApps();
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const key = q.trim().toLocaleLowerCase();
  const list = key ? all.filter((a) => [appName(a), a.name, a.genericName, a.keywords].some((x) => x && String(x).toLocaleLowerCase().includes(key))) : all;
  const idx = Math.max(0, Math.min(sel, list.length - 1));
  const open = (a) => { if (!a) return; onClose(); launchApp(a.id); };
  const onKey = (e) => {
    const n = list.length;
    if (!n) return;
    const step = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: COLS, ArrowUp: -COLS }[e.key];
    if (step === undefined) return;
    // the grid mirrors in a right-to-left language: the arrow keys follow what the person sees
    const s = direction() === 'rtl' && (e.key === 'ArrowRight' || e.key === 'ArrowLeft') ? -step : step;
    setSel(Math.max(0, Math.min(n - 1, idx + s)));
  };
  const rows = Math.ceil(list.length / COLS);
  const gridH = Math.min(4, Math.max(1, rows)) * (CELL_H + GAP);
  return (
    <Panel k={k} d={d} width={COLS * (CELL_W + GAP) + 32} onClose={onClose}>
      <SearchField value={q} onChange={(v) => { setQ(v); setSel(0); }} autoFocus placeholder={t('theme-meridian.launcher.search')}
        onSubmit={() => open(list[idx])} onCancel={() => { if (!q) onClose(); }} onKeyDown={onKey} />
      <Text style={{ fontSize: 12, fontWeight: 600, color: k.textDim, textAlign: 'start' }}>{key ? t('theme-meridian.launcher.matching') : t('shell.menu.apps')}</Text>
      {list.length ? (
        <ScrollView style={{ height: gridH }}>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: GAP }}>
            {list.map((a, i) => <Cell key={a.id} k={k} a={a} on={i === idx} onHover={() => setSel(i)} onOpen={() => open(a)} />)}
          </View>
        </ScrollView>
      ) : (
        <Text style={{ fontSize: 13, color: k.textDim, textAlign: 'center', paddingVertical: 24 }}>{t('shell.launchpad.empty')}</Text>
      )}
    </Panel>
  );
}

// Each app's own icon (LordOS 0.8.9.6.2 hands a community theme the launcher list's icons as facade components); an
// app without one gets a monogram tile.
const APP_ICONS = true;

function Monogram({ k, name, on }) {
  const ch = Array.from(String(name || '?').trim())[0] || '?';
  return (
    <View style={{ width: 44, height: 44, borderRadius: k.controlRadius, alignItems: 'center', justifyContent: 'center', backgroundColor: on ? k.accent : k.container }}>
      <Text style={{ fontSize: 19, fontWeight: 700, color: on ? k.onAccent : k.onContainer }}>{ch.toLocaleUpperCase()}</Text>
    </View>
  );
}

function Cell({ k, a, on, onHover, onOpen }) {
  const Icon = APP_ICONS ? a.Icon : null;
  return (
    <View onClick={onOpen} onMouseEnter={onHover}
      style={{ width: CELL_W, height: CELL_H, alignItems: 'center', justifyContent: 'center', gap: 8, borderRadius: k.controlRadius,
        backgroundColor: on ? k.container : 'transparent', border: `1px solid ${on ? k.accent : 'transparent'}` }}>
      {Icon ? <Icon size={44} /> : <Monogram k={k} name={appName(a)} on={on} />}
      <Text style={{ width: CELL_W - 8, fontSize: 12, fontWeight: 500, textAlign: 'center', whiteSpace: 'nowrap', textOverflow: 'ellipsis',
        color: on ? k.onContainer : k.text }}>{appName(a)}</Text>
    </View>
  );
}
