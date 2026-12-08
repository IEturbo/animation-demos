import { CSSTransition, TransitionGroup } from 'react-transition-group';
import { useRef, useState } from 'react';

export default function TransitionGroupList () {
  const [items, setItems] = useState<number[]>([0, 1, 2]);
  const nextId = useRef(3);
  return (
    <div>
      <style>{`
        .rtg-list-item {
          padding: 8px 12px;
          margin: 4px 0;
          background: #f0f9ff;
          border-left: 4px solid #38bdf8;
          border-radius: 6px;
          color: #075985;
        }
        .rtg-list-enter { opacity: 0; transform: translateX(-20px); }
        .rtg-list-enter-active { opacity: 1; transform: translateX(0); transition: all 240ms ease-out; }
        .rtg-list-exit { opacity: 1; }
        .rtg-list-exit-active { opacity: 0; transform: translateX(20px); transition: all 240ms ease-in; }
      `}</style>
      <div style={{ marginBottom: 12, display: 'flex', gap: 8 }}>
        <button
          onClick={() => {
            setItems([...items, nextId.current]);
            nextId.current += 1;
          }}
          style={{ padding: '6px 12px', cursor: 'pointer' }}
        >
          添加
        </button>
        <button
          onClick={() => setItems(items.slice(0, -1))}
          disabled={items.length === 0}
          style={{ padding: '6px 12px', cursor: 'pointer' }}
        >
          移除末尾
        </button>
      </div>
      <TransitionGroup component="div" style={{ maxWidth: 260 }}>
        {items.map((id) => (
          <CSSTransition key={id} timeout={240} classNames="rtg-list">
            <div className="rtg-list-item">Item {id}</div>
          </CSSTransition>
        ))}
      </TransitionGroup>
    </div>
  );
}
