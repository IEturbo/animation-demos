import type { CSSProperties } from 'react';
import { useState } from 'react';

type CustomVars = CSSProperties & Partial<Record<'--animate-duration' | '--animate-delay' | '--animate-repeat', string>>;

export default function Custom () {
  const [replayKey, setReplayKey] = useState(0);

  const slow: CustomVars = {
    '--animate-duration': '3s',
  };
  const delayed: CustomVars = {
    '--animate-delay': '1s',
    '--animate-duration': '1s',
  };
  const repeated: CustomVars = {
    '--animate-repeat': '3',
    '--animate-duration': '0.6s',
  };

  const replay = () => setReplayKey((k) => k + 1);

  return (
    <div>
      <button
        onClick={replay}
        style={{ marginBottom: 16, padding: '8px 16px', cursor: 'pointer' }}
      >
        重新播放
      </button>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <div
          key={`slow-${replayKey}`}
          className="animate__animated animate__fadeInUp"
          style={{
            ...slow,
            width: 140,
            height: 100,
            background: '#8b5cf6',
            borderRadius: 10,
            color: '#fff',
            padding: 12,
            boxSizing: 'border-box',
          }}
        >
          <div style={{ fontWeight: 600 }}>duration: 3s</div>
          <div style={{ fontSize: 12, opacity: 0.85 }}>慢速入场</div>
        </div>
        <div
          key={`delayed-${replayKey}`}
          className="animate__animated animate__zoomIn"
          style={{
            ...delayed,
            width: 140,
            height: 100,
            background: '#f59e0b',
            borderRadius: 10,
            color: '#fff',
            padding: 12,
            boxSizing: 'border-box',
          }}
        >
          <div style={{ fontWeight: 600 }}>delay: 1s</div>
          <div style={{ fontSize: 12, opacity: 0.85 }}>延迟触发</div>
        </div>
        <div
          key={`repeated-${replayKey}`}
          className="animate__animated animate__headShake"
          style={{
            ...repeated,
            width: 140,
            height: 100,
            background: '#10b981',
            borderRadius: 10,
            color: '#fff',
            padding: 12,
            boxSizing: 'border-box',
          }}
        >
          <div style={{ fontWeight: 600 }}>repeat: 3</div>
          <div style={{ fontSize: 12, opacity: 0.85 }}>强调抖动 x3</div>
        </div>
      </div>
    </div>
  );
}
