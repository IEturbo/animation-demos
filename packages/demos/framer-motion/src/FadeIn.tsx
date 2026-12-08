import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';

export default function FadeIn () {
  const [show, setShow] = useState(true);
  return (
    <div>
      <button
        onClick={() => setShow(!show)}
        style={{
          marginBottom: 16,
          padding: '8px 16px',
          cursor: 'pointer',
        }}
      >
        {show ? '隐藏' : '显示'}
      </button>
      <AnimatePresence mode="wait">
        {show && (
          <motion.div
            key="box"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            style={{
              width: 120,
              height: 120,
              background: '#3b82f6',
              borderRadius: 12,
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
