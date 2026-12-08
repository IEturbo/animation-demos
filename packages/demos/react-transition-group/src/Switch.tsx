import { CSSTransition, SwitchTransition } from 'react-transition-group';
import { useState } from 'react';

export default function Switch () {
  const [mode, setMode] = useState<'a' | 'b'>('a');
  return (
    <div>
      <style>{`
        .rtg-switch-panel {
          padding: 20px;
          border-radius: 8px;
          font-weight: 600;
          color: #1f2937;
        }
        .rtg-switch-panel-a { background: #fef3c7; }
        .rtg-switch-panel-b { background: #dbeafe; }
        .rtg-switch-enter { opacity: 0; transform: scale(0.92); }
        .rtg-switch-enter-active { opacity: 1; transform: scale(1); transition: all 220ms ease-out; }
        .rtg-switch-exit { opacity: 1; }
        .rtg-switch-exit-active { opacity: 0; transform: scale(1.08); transition: all 220ms ease-in; }
      `}</style>
      <button
        onClick={() => setMode(mode === 'a' ? 'b' : 'a')}
        style={{ marginBottom: 12, padding: '8px 16px', cursor: 'pointer' }}
      >
        切换到 {mode === 'a' ? 'B' : 'A'}
      </button>
      <SwitchTransition mode="out-in">
        <CSSTransition key={mode} timeout={220} classNames="rtg-switch">
          <div className={`rtg-switch-panel rtg-switch-panel-${mode}`}>
            {mode === 'a' ? '视图 A · mode=out-in 让旧元素完全离场后再入场' : '视图 B · 切换动画无重叠，避免布局抖动'}
          </div>
        </CSSTransition>
      </SwitchTransition>
    </div>
  );
}
