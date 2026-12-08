import { animated, useTrail } from '@react-spring/web';
import { useEffect, useState } from 'react';

const ITEMS = ['T', 'R', 'A', 'I', 'L'];

export default function UseTrail () {
  const [on, setOn] = useState(false);
  const [trails, api] = useTrail(
    ITEMS.length,
    () => ({
      x: on ? 220 : 0,
      opacity: on ? 1 : 0.3,
      config: { tension: 260, friction: 24 },
    }),
    [on],
  );

  useEffect(() => {
    return () => {
      api.stop();
    };
  }, [api]);

  return (
    <div>
      <button
        onClick={() => setOn(!on)}
        style={{ marginBottom: 16, padding: '8px 16px', cursor: 'pointer' }}
      >
        {on ? '收回' : '展开'}
      </button>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {trails.map((style, i) => (
          <animated.div
            key={i}
            style={{
              ...style,
              width: 60,
              height: 40,
              background: `hsl(${i * 55}, 70%, 60%)`,
              borderRadius: 8,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontWeight: 600,
            }}
          >
            {ITEMS[i]}
          </animated.div>
        ))}
      </div>
    </div>
  );
}
