// Panel.jsx — the card that drops from the island (launcher, Quick Settings, open windows): centred under the island
// of display d, in the popover layer, closed by a click outside or Escape. Opaque (popupBg): no blur behind a large
// surface, so opening it repaints only its own rectangle.
import { View, Layer, addListener } from '@lordos/sdk';
import { useEffect } from 'react';
import { ISLAND_TOP, ISLAND_H } from './Island.jsx';
import { onEscape } from './escape.js';

export function Panel({ k, d, width, onClose, children }) {
  useEffect(() => addListener('keydown', (e) => { if (e.key === 'Escape') onClose(); }), [onClose]);
  useEffect(() => onEscape(onClose), [onClose]);
  const w = Math.min(width, d.w - 24);
  return (
    <Layer name="popover">
      <View onMouseDown={onClose} style={{ position: 'absolute', left: 0, top: 0, right: 0, bottom: 0 }} />
      <View onMouseDown={(e) => e.stopPropagation()}
        style={{ position: 'absolute', left: d.x + Math.round((d.w - w) / 2), top: d.y + ISLAND_TOP + ISLAND_H + 8, width: w,
          maxHeight: d.h - ISLAND_TOP - ISLAND_H - 32, padding: 16, gap: 12, borderRadius: k.menuRadius, backgroundColor: k.popupBg,
          border: `1px solid ${k.islandBorder}`, boxShadow: k.shadow }}>
        {children}
      </View>
    </Layer>
  );
}
