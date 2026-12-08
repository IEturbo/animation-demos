import { animate } from 'motion';
import { useEffect, useRef } from 'react';

type Controls = ReturnType<typeof animate>;

export default function Basic () {
  const boxRef = useRef<HTMLDivElement>(null);
  const ctrlRef = useRef<Controls | null>(null);

  const run = () => {
    if (!boxRef.current) return;
    ctrlRef.current?.stop();
    ctrlRef.current = animate(
      boxRef.current,
      { x: [0, 240], rotate: [0, 360] },
      { duration: 1, ease: 'easeInOut' },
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
      <div
        ref={boxRef}
        style={{
          width: 80,
          height: 80,
          background: '#8b5cf6',
          borderRadius: 12,
        }}
      />
    </div>
  );
}
