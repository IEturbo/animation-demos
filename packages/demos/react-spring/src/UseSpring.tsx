import { animated, useSpring } from '@react-spring/web';
import { useEffect, useState } from 'react';

export default function UseSpring () {
  const [playing, setPlaying] = useState(true);
  // react-spring v9's `SpringRef.start()` returns `AsyncResult[]` (one per
  // controller), NOT a Promise. Awaiting that array resolves on the very next
  // microtask (arrays are not thenable), so a `while (await api.start(...))`
  // loop spins synchronously and freezes the main thread. The idiomatic way
  // to loop an animation is the built-in `loop: { reverse: true }` prop,
  // which the Controller schedules internally.
  const [styles, api] = useSpring(() => ({
    from: { x: 0, rotate: '0deg' },
    to: { x: 240, rotate: '360deg' },
    config: { duration: 1200 },
    loop: { reverse: true },
  }));

  useEffect(() => {
    if (playing) api.resume();
    else api.pause();
  }, [api, playing]);

  useEffect(() => {
    return () => {
      api.stop();
    };
  }, [api]);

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
