import { animate, stagger } from 'motion';
import { useEffect, useRef } from 'react';

type Controls = ReturnType<typeof animate>;

const COUNT = 6;

export default function Stagger () {
  const containerRef = useRef<HTMLDivElement>(null);
  const ctrlRef = useRef<Controls | null>(null);

  const run = () => {
    if (!containerRef.current) return;
    ctrlRef.current?.stop();
    const items = containerRef.current.querySelectorAll('.mt-stagger-item');
    ctrlRef.current = animate(
      items,
      { y: [0, -24, 0], opacity: [1, 0.4, 1] },
      { duration: 0.9, delay: stagger(0.12) },
    );
  };

  useEffect(() => {
    run();
    return () => {
      ctrlRef.current?.stop();
    };
  }, []);

  return (
    <div>
      <button
        onClick={run}
        style={{ marginBottom: 16, padding: '8px 16px', cursor: 'pointer' }}
      >
        重播
      </button>
      <div ref={containerRef} style={{ display: 'flex', gap: 8 }}>
        {Array.from({ length: COUNT }).map((_, i) => (
          <div
            key={i}
            className="mt-stagger-item"
            style={{
              width: 40,
              height: 40,
              background: `hsl(${i * 55}, 70%, 60%)`,
              borderRadius: 8,
            }}
          />
        ))}
      </div>
    </div>
  );
}
