import { animate } from 'motion';
import { useEffect, useRef } from 'react';

type Controls = ReturnType<typeof animate>;

export default function Spring () {
  const boxRef = useRef<HTMLDivElement>(null);
  const ctrlRef = useRef<Controls | null>(null);

  const run = () => {
    if (!boxRef.current) return;
    ctrlRef.current?.stop();
    ctrlRef.current = animate(
      boxRef.current,
      { scale: [1, 1.4, 1] },
      { type: 'spring', stiffness: 320, damping: 12, mass: 0.8 },
    );
  };

  useEffect(() => {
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
        触发 spring
      </button>
      <div style={{ display: 'flex', alignItems: 'center', height: 120 }}>
        <div
          ref={boxRef}
          style={{
            width: 80,
            height: 80,
            background: '#0ea5e9',
            borderRadius: 16,
          }}
        />
      </div>
    </div>
  );
}
