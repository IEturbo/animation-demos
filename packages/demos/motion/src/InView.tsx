import { animate, inView } from 'motion';
import { useEffect, useRef } from 'react';

const ITEMS = 6;

export default function InView () {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const root = containerRef.current;
    const targets = root.querySelectorAll('.mt-inview-item');
    const unsubscribes: Array<() => void> = [];
    targets.forEach((el) => {
      // Reset to hidden so scrolling back re-triggers the entrance.
      (el as HTMLElement).style.opacity = '0';
      (el as HTMLElement).style.transform = 'translateX(-24px)';
      const unsub = inView(
        el as Element,
        (entry) => {
          animate(
            entry.target,
            { opacity: 1, x: 0 },
            { duration: 0.55, ease: 'easeOut' },
          );
          // Return an exit handler so leaving view resets for replay.
          return ({ target }) => {
            (target as HTMLElement).style.opacity = '0';
            (target as HTMLElement).style.transform = 'translateX(-24px)';
          };
        },
        { root, amount: 0.6 },
      );
      unsubscribes.push(unsub);
    });
    return () => {
      unsubscribes.forEach((fn) => fn());
    };
  }, []);

  return (
    <div>
      <p style={{ marginTop: 0, color: '#6b7280', fontSize: 14 }}>
        在下方容器内上下滚动，每个元素进入视口 60% 时触发动画。
      </p>
      <div
        ref={containerRef}
        style={{
          height: 280,
          overflowY: 'auto',
          border: '1px solid #e5e7eb',
          borderRadius: 8,
          padding: 12,
          background: '#fafafa',
        }}
      >
        <div style={{ height: 100 }} />
        {Array.from({ length: ITEMS }).map((_, i) => (
          <div
            key={i}
            className="mt-inview-item"
            style={{
              padding: '12px 16px',
              margin: '12px 0',
              background: `hsl(${i * 45}, 65%, 65%)`,
              borderRadius: 8,
              color: '#fff',
              fontWeight: 600,
            }}
          >
            Item {i + 1}
          </div>
        ))}
        <div style={{ height: 100 }} />
      </div>
    </div>
  );
}
