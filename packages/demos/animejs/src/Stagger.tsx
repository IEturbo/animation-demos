import anime from 'animejs';
import { useEffect, useRef } from 'react';

export default function Stagger () {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    anime({
      targets: ref.current.querySelectorAll('.grid-cell'),
      scale: [
        { value: 0.2, duration: 600, easing: 'easeOutSine' },
        { value: 1, duration: 1200, easing: 'easeInOutBack' },
      ],
      delay: anime.stagger(80, { grid: [10, 10], from: 'center' }),
    });
  }, []);
  return (
    <div
      ref={ref}
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(10, 24px)',
        gap: 4,
      }}
    >
      {Array.from({ length: 100 }).map((_, i) => (
        <div
          key={i}
          className="grid-cell"
          style={{
            width: 20,
            height: 20,
            background: `hsl(${i * 3.6}, 60%, 60%)`,
            borderRadius: 3,
          }}
        />
      ))}
    </div>
  );
}
