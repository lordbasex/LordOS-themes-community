// Menu.jsx — draws a menu from the SDK's item lists: [{ label, onClick, hint, disabled, checked, submenu, header } | '-']
// as useAppMenus, appMenuItems, windowMenuItems and dockMenu return them. It goes in the popover layer, so it is never
// under the Dock or a window; a click outside or Escape closes it. A submenu is shown inline under its label to keep
// the theme small (LordOS's own themes open real submenus: themes/classic/components/Menu.jsx); in a long menu (the
// window menu, 1.2.0) a submenu stays folded under its label, › to unfold it, so the rows after it stay in view.
//
//   <Menu t={tokens} at={{ x, y }} items={…} onClose={…} />      opens downwards from y
//   <Menu t={tokens} at={{ x, bottom }} items={…} onClose={…} />  opens upwards, its bottom `bottom` px above the screen's
import { View, Text, Layer, ScrollView, screen, direction, addListener } from '@lordos/sdk';
import { useEffect, useState } from 'react';
import { onEscape } from './escape.js';

const MIN_W = 248, MAX_W = 400;
// the width a row asks for (its check, label, hint and fold mark, with the paddings): the menu is as wide as its longest row
const measure = (s, size) => (typeof lord !== 'undefined' && lord.measureText ? lord.measureText(String(s), size, 400) : String(s).length * size * 0.55);
const rowWidth = (it) => 50 + measure(it.label, 13) + (it.hint ? 8 + measure(it.hint, 12) : 0) + (it.fold != null ? 16 : 0);
const ROW = 26;
const SEP = 9;

const FOLD_AT = 14;      // rows: a menu longer than this once unfolded keeps its submenus folded

export function Menu({ t, at, items, onClose }) {
  useEffect(() => addListener('keydown', (e) => { if (e.key === 'Escape') onClose(); }), [onClose]);
  useEffect(() => onEscape(onClose), [onClose]);
  const [unfolded, setUnfolded] = useState(() => new Set());
  const count = (list) => (list || []).reduce((n, it) => n + 1 + (it && it !== '-' && it.submenu ? count(it.submenu) : 0), 0);
  const fold = count(items) > FOLD_AT;
  const flat = [];
  const add = (list, top) => {
    for (const [i, it] of (list || []).entries()) {
      if (it && it !== '-' && it.submenu) {
        if (fold && top) {
          const open = unfolded.has(i);
          flat.push({ label: it.label, fold: i, open, disabled: it.disabled || !it.submenu.length });
          if (open) { add(it.submenu, false); flat.push('-'); }
        } else { flat.push({ label: it.label, header: true }); add(it.submenu, false); flat.push('-'); }
      } else flat.push(it);
    }
  };
  add(items, true);
  const toggle = (i) => setUnfolded((s) => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n; });
  while (flat.length && (flat[flat.length - 1] === '-' || flat[flat.length - 1] == null)) flat.pop();
  const h = Math.min(flat.reduce((n, it) => n + (it === '-' || it == null ? SEP : ROW), 0) + 10, screen.height - 120);
  // right to left: the menu opens towards the inside, its right edge at x
  const W = Math.max(MIN_W, Math.min(MAX_W, Math.max(0, ...flat.filter((it) => it && it !== '-' && it.label).map(rowWidth))));
  const x0 = direction() === 'rtl' ? at.x - W : at.x;
  const left = Math.max(8, Math.min(x0, screen.width - W - 8));
  const place = at.bottom != null ? { bottom: at.bottom } : { top: Math.max(8, Math.min(at.y, screen.height - h - 12)) };
  return (
    <Layer name="popover">
      <View onMouseDown={onClose} style={{ position: 'absolute', left: 0, top: 0, right: 0, bottom: 0 }} />
      <View onMouseDown={(e) => e.stopPropagation()}
        style={{ position: 'absolute', left, ...place, width: W, padding: 5, borderRadius: t.menuRadius, backgroundColor: t.popupBg,
          border: `1px solid ${t.windowBorder}`, boxShadow: t.shadow }}>
        <ScrollView style={{ height: h - 10 }}>
          {flat.map((it, i) => (it === '-' || it == null
            ? <View key={i} style={{ height: 1, marginVertical: 4, backgroundColor: t.separator }} />
            : <MenuItem key={i} t={t} item={it} onClose={onClose} onFold={toggle} />))}
        </ScrollView>
      </View>
    </Layer>
  );
}

function MenuItem({ t, item, onClose, onFold }) {
  const [hover, setHover] = useState(false);
  const off = item.disabled || item.header;
  const lit = hover && !off;
  const fg = lit ? t.onAccent : off ? t.textDim : t.text;
  const folds = item.fold != null;
  return (
    <View onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      onClick={() => { if (off) return; if (folds) { onFold(item.fold); return; } onClose(); item.onClick?.(); }}
      style={{ flexDirection: 'row', alignItems: 'center', height: ROW, paddingHorizontal: 8, borderRadius: t.menuItemRadius,
        backgroundColor: lit ? t.accent : 'transparent' }}>
      <Text style={{ width: 16, fontSize: 12, color: fg }}>{item.checked ? '✓' : ''}</Text>
      <Text style={{ flex: 1, fontSize: 13, textAlign: 'start', whiteSpace: 'nowrap', textOverflow: 'ellipsis',
        fontWeight: item.header ? 600 : 400, color: fg }}>{item.label}</Text>
      {item.hint ? <Text style={{ fontSize: 12, color: lit ? t.onAccent : t.textDim }}>{item.hint}</Text> : null}
      {folds ? <Text style={{ fontSize: 12, color: lit ? t.onAccent : t.textDim }}>{item.open ? '⌄' : '›'}</Text> : null}
    </View>
  );
}
