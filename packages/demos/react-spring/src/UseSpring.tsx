import { animated, useSpring } from '@react-spring/web';
import { useEffect, useState } from 'react';

export default function UseSpring () {
  const [playing, setPlaying] = useState(true);
  const [styles, api] = useSpring(() => ({
    x: 0,
    rotate: '0deg',
    config: { duration: 1200 },
  }));

  useEffect(() => {
    if (!playing) return;
    let cancelled = false;
    (async () => {
      while (!cancelled) {
        await api.start({ x: 240, rotate: '360deg' });
        if (cancelled) break;
        await api.start({ x: 0, rotate: '0deg' });
      }
    })();
    return () => {
      cancelled = true;
      api.stop();
    };
  }, [api, playing]);

  return (
    <div>
      <button
        onClick={() => setPlaying((p) => !p)}
        style={{ marginBottom: 16, padding: '8px 16px', cursor: 'pointer' }}
      >
        {playing ? '暂停' : '播放'}
      </button>
      <animated.div
        style={{
          ...styles,
          width: 80,
          height: 80,
          background: '#6366f1',
          borderRadius: 12,
        }}
      />
    </div>
  );
}
