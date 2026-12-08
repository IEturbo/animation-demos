import { useState } from 'react';

const ENTRANCES = [
  'fadeInUp',
  'bounceIn',
  'zoomIn',
  'flipInX',
  'slideInLeft',
  'rotateIn',
] as const;

export default function Entrance () {
  const [active, setActive] = useState<string | null>(null);
  return (
    <div>
      <div style={{ marginBottom: 16, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {ENTRANCES.map((name) => (
          <button
            key={name}
            onClick={() => setActive(name)}
            style={{ padding: '6px 12px', cursor: 'pointer' }}
          >
            {name}
          </button>
        ))}
      </div>
      <div
        key={active ?? 'idle'}
        className={active ? `animate__animated animate__${active}` : ''}
        onAnimationEnd={() => setActive(null)}
        style={{
          width: 160,
          height: 120,
          background: '#3b82f6',
          borderRadius: 12,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          fontWeight: 600,
        }}
      >
        {active ?? '点击按钮播放'}
      </div>
    </div>
  );
}
