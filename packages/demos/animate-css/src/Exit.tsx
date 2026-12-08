import { useState } from 'react';

const EXITS = ['fadeOut', 'bounceOut', 'zoomOut', 'rotateOut', 'slideOutRight'] as const;

export default function Exit () {
  const [visible, setVisible] = useState(true);
  const [anim, setAnim] = useState<string>('fadeOut');

  const play = (name: string) => {
    setAnim(name);
    setVisible(true);
  };

  return (
    <div>
      <div style={{ marginBottom: 16, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {EXITS.map((name) => (
          <button
            key={name}
            onClick={() => play(name)}
            style={{ padding: '6px 12px', cursor: 'pointer' }}
          >
            {name}
          </button>
        ))}
      </div>
      {visible && (
        <div
          key={anim}
          className={`animate__animated animate__${anim}`}
          onAnimationEnd={() => setVisible(false)}
          style={{
            width: 160,
            height: 120,
            background: '#ef4444',
            borderRadius: 12,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontWeight: 600,
          }}
        >
          {anim}
        </div>
      )}
      {!visible && (
        <button
          onClick={() => play(anim)}
          style={{ padding: '6px 12px', cursor: 'pointer' }}
        >
          重新出现
        </button>
      )}
    </div>
  );
}
