import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Layout () {
  const [big, setBig] = useState(false);
  return (
    <div>
      <button
        onClick={() => setBig(!big)}
        style={{
          marginBottom: 16,
          padding: '8px 16px',
          cursor: 'pointer',
        }}
      >
        切换大小
      </button>
      <motion.div
        layout
        style={{
          width: big ? 200 : 100,
          height: big ? 200 : 100,
          background: '#8b5cf6',
          borderRadius: 12,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      />
    </div>
  );
}
