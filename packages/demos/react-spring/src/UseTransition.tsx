import { animated, useTransition } from '@react-spring/web';
import { useRef, useState } from 'react';

export default function UseTransition () {
  const [items, setItems] = useState<number[]>([0, 1, 2]);
  const nextId = useRef(3);
  const transitions = useTransition(items, {
    keys: (item) => item,
    from: { opacity: 0, height: 0, marginBottom: 0 },
    enter: { opacity: 1, height: 40, marginBottom: 8 },
    leave: { opacity: 0, height: 0, marginBottom: 0 },
    config: { duration: 260 },
  });

  return (
    <div>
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
          移除最后一个
        </button>
      </div>
      <div style={{ maxWidth: 260 }}>
        {transitions((style, item) => (
          <animated.div
            style={{
              ...style,
              background: `hsl(${(item * 60) % 360}, 65%, 65%)`,
              borderRadius: 6,
              color: '#fff',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              paddingLeft: 12,
              overflow: 'hidden',
            }}
          >
            Item {item}
          </animated.div>
        ))}
      </div>
    </div>
  );
}
