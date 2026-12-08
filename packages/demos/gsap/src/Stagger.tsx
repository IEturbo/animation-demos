import gsap from 'gsap';
import { useRef } from 'react';

export default function Stagger () {
  const gridRef = useRef<HTMLDivElement>(null);
  const play = () => {
    gsap.fromTo(
      '.stagger-dot',
      { scale: 0, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.6,
        ease: 'back.out(1.7)',
        stagger: { each: 0.05, grid: [6, 6], from: 'center' },
      },
    );
  };
  return (
    <div>
      <button
        onClick={play}
        style={{ marginBottom: 16, padding: '8px 16px', cursor: 'pointer' }}
      >
        播放波浪
      </button>
      <div
        ref={gridRef}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(6, 40px)',
          gap: 8,
        }}
      >
        {Array.from({ length: 36 }).map((_, i) => (
          <div
            key={i}
            className="stagger-dot"
            style={{
              width: 30,
              height: 30,
              borderRadius: '50%',
              background: `hsl(${i * 10}, 70%, 60%)`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
