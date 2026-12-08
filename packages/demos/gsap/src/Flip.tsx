import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';

gsap.registerPlugin(Flip);

export default function FlipDemo () {
  const [grid, setGrid] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const toggle = () => {
    const state = Flip.getState('.flip-item');
    // Flush React state synchronously so the DOM reflects the new layout
    // before Flip.from() measures the "after" positions.
    flushSync(() => setGrid(!grid));
    Flip.from(state, {
      duration: 0.6,
      ease: 'power2.inOut',
      absolute: true,
      stagger: 0.05,
    });
  };
  return (
    <div>
      <button
        onClick={toggle}
        style={{ marginBottom: 16, padding: '8px 16px', cursor: 'pointer' }}
      >
        {grid ? '切换为列表' : '切换为网格'}
      </button>
      <div
        ref={containerRef}
        style={{
          display: grid ? 'grid' : 'flex',
          gridTemplateColumns: grid ? 'repeat(3, 80px)' : undefined,
          flexDirection: grid ? undefined : 'column',
          gap: 8,
        }}
      >
        {['A', 'B', 'C', 'D', 'E', 'F'].map((label, i) => (
          <div
            key={i}
            className="flip-item"
            style={{
              width: grid ? 80 : '100%',
              height: 60,
              background: `hsl(${i * 60}, 65%, 65%)`,
              borderRadius: 6,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontWeight: 600,
            }}
          >
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}
