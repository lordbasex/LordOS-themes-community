// mediaHook.js: what is playing, for the dashboard, in one shape: { title, artist, image, playing, pos, duration } or
// null. A LordOS player (sdk/media.js nowPlaying) first, else a Linux player over MPRIS (linuxPlayers). Its position is
// moved forward once a second only while something plays and the dashboard is out. Read only (the "media"
// capability): the controls are LordOS's own <NowPlayingTile> in the Media tab (components/Panels.jsx).
import { useEffect, useState } from 'react';
import { useLinuxPlayers, useNowPlaying, useThumb } from '@lordos/sdk';

export function useMediaEntry() {
  const own = useNowPlaying();
  const players = useLinuxPlayers();
  const p = own ? null : players.find((x) => x.status === 'playing') || players[0] || null;
  const ticking = !own && !!p && p.status === 'playing';
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!ticking) return undefined;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [ticking]);

  let e = null;
  if (own) {
    e = { title: own.title, artist: own.artist, art: '', cover: own.cover || null, playing: !!own.playing, pos: own.pos || 0,
      duration: own.duration || 0 };
  } else if (p) {
    const playing = p.status === 'playing';
    let pos = playing ? p.pos + Math.max(0, now - (p.at || now)) : p.pos;
    if (p.length) pos = Math.min(pos, p.length);
    e = { title: p.title, artist: p.artist, art: p.art || '', cover: null, playing, pos, duration: p.length || 0 };
  }
  const thumb = useThumb(e && e.art ? e.art : null, 256);
  if (!e) return null;
  return { ...e, image: e.cover || thumb || null };
}
