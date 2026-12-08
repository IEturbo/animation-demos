import { LayoutGroup, motion } from 'framer-motion';
import { useState } from 'react';

export default function SharedLayout () {
  const [selected, setSelected] = useState<number | null>(null);
  const items = [
    { id: 0, color: '#ef4444', label: 'A' },
    { id: 1, color: '#3b82f6', label: 'B' },
    { id: 2, color: '#22c55e', label: 'C' },
  ];
  return (
    <LayoutGroup>
      <div style={{ display: 'flex', gap: 12 }}>
        {items.map((item) => (
          <motion.div
            key={item.id}
            layoutId={`box-${item.id}`}
            onClick={() =>
              setSelected(selected === item.id ? null : item.id)
            }
            style={{
              width: 60,
              height: 60,
              background: item.color,
              borderRadius: 8,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
            }}
          >
            {item.label}
          </motion.div>
        ))}
      </div>
      {selected !== null && (
        <motion.div
          layoutId={`box-${selected}`}
          style={{
            marginTop: 16,
            padding: 24,
            background: items[selected].color,
            borderRadius: 12,
            color: '#fff',
            width: '100%',
            maxWidth: 300,
          }}
        >
          展开内容 {items[selected].label}
        </motion.div>
      )}
    </LayoutGroup>
  );
}
