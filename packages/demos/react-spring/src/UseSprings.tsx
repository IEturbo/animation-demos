import { animated, useSprings } from '@react-spring/web';
import { useEffect } from 'react';

const COLORS = [
  '#f87171',
  '#fb923c',
  '#facc15',
  '#4ade80',
  '#22d3ee',
  '#60a5fa',
  '#a78bfa',
  '#f472b6',
  '#c084fc',
];
const COUNT = 9;

export default function UseSprings () {
  const [springs, api] = useSprings(COUNT, () => ({
    scale: 1,
    config: { tension: 320, friction: 18 },
  }));

  useEffect(() => {
    return () => {
      api.stop();
    };
  }, [api]);

  const bump = (target: number) => {
    api.start((index) => ({ scale: index === target ? 1.4 : 1 }));
  };

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(3, 80px)`,
        gap: 12,
      }}
    >
      {springs.map((style, i) => (
        <animated.div
          key={i}
          onClick={() => bump(i)}
          style={{
            ...style,
            width: 72,
            height: 72,
            background: COLORS[i],
            borderRadius: 10,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontWeight: 600,
            userSelect: 'none',
          }}
        >
          {i + 1}
        </animated.div>
      ))}
    </div>
  );
}
