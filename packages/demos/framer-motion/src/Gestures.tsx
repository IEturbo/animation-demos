import { motion } from 'framer-motion';

export default function Gestures () {
  return (
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
      <motion.div
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        style={{
          width: 100,
          height: 100,
          background: '#f59e0b',
          borderRadius: 12,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          fontSize: 13,
        }}
      >
        Hover / Tap
      </motion.div>
      <motion.div
        drag
        dragConstraints={{ left: 0, right: 200, top: 0, bottom: 200 }}
        style={{
          width: 100,
          height: 100,
          background: '#10b981',
          borderRadius: 12,
          cursor: 'grab',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          fontSize: 13,
        }}
      >
        Drag me
      </motion.div>
    </div>
  );
}
