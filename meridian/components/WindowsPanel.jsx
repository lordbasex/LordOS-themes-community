// WindowsPanel.jsx — the island's expanded view in TarsiusDev's design: what is playing, then every open window (a
// click brings it to the front, × closes it).
import { View, Text, ScrollView, wm, windowTitle, windowIcon, useNowPlaying, t } from '@lordos/sdk';
import { useState } from 'react';
import { Panel } from './Panel.jsx';

const ROW = 36;

function Row({ k, w, focused, onPick }) {
  const [hover, setHover] = useState(false);
  const Icon = windowIcon(w);
  const title = windowTitle(w);
  return (
    <View onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{ height: ROW, flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 8, borderRadius: k.controlRadius,
        backgroundColor: focused ? k.container : hover ? k.hover : 'transparent' }}>
      <View onClick={onPick} style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8, height: ROW }}>
        {Icon ? <Icon size={18} /> : null}
        <Text style={{ flex: 1, fontSize: 13, textAlign: 'start', whiteSpace: 'nowrap', textOverflow: 'ellipsis', color: focused ? k.onContainer : k.text }}>{title}</Text>
        {w.minimized ? <Text style={{ fontSize: 11, color: k.textDim }}>{t('theme-meridian.windows.minimized')}</Text> : null}
      </View>
      <View onClick={() => wm.close(w.id)} accessibilityLabel={t('shell.classic.close')}
        style={{ width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: hover ? k.pill : 'transparent' }}>
        <Text style={{ fontSize: 13, color: k.textDim }}>×</Text>
      </View>
    </View>
  );
}

export function WindowsPanel({ k, d, windows, focused, onClose }) {
  const media = useNowPlaying();
  return (
    <Panel k={k} d={d} width={380} onClose={onClose}>
      {media?.title ? (
        <View style={{ paddingHorizontal: 12, paddingVertical: 10, gap: 2, borderRadius: k.controlRadius, backgroundColor: k.container }}>
          <Text style={{ fontSize: 11, fontWeight: 600, textAlign: 'start', color: k.onContainer }}>{t('shell.widgets.nowplaying.name')}</Text>
          <Text style={{ fontSize: 13, fontWeight: 600, textAlign: 'start', color: k.onContainer }}>{media.title}</Text>
          {media.artist ? <Text style={{ fontSize: 11, textAlign: 'start', color: k.onContainer }}>{media.artist}</Text> : null}
        </View>
      ) : null}
      <Text style={{ fontSize: 12, fontWeight: 600, textAlign: 'start', color: k.textDim }}>{t('theme-meridian.windows.count', { n: windows.length })}</Text>
      {windows.length ? (
        <ScrollView style={{ height: Math.min(8, windows.length) * ROW }}>
          {windows.map((w) => <Row key={w.id} k={k} w={w} focused={w.id === focused && !w.minimized} onPick={() => { onClose(); wm.focus(w.id); }} />)}
        </ScrollView>
      ) : (
        <Text style={{ fontSize: 12, textAlign: 'start', color: k.textDim }}>{t('theme-meridian.windows.none')}</Text>
      )}
    </Panel>
  );
}
