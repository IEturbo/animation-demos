import { motion } from 'framer-motion';

const items = ['苹果', '香蕉', '樱桃', '葡萄', '西瓜'];

export default function Stagger () {
  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.12 } },
  };
  const child = {
    hidden: { opacity: 0, x: -40 },
    show: {
      opacity: 1,
      x: 0,
      transition: { type: 'spring', stiffness: 200 },
    },
  };
  return (
    <motion.ul
      variants={container}
      initial="hidden"
      animate="show"
      style={{ listStyle: 'none', padding: 0 }}
    >
      {items.map((item, i) => (
        <motion.li
          key={i}
          variants={child}
          style={{
            padding: '10px 16px',
            marginBottom: 8,
            background: '#eff6ff',
            borderRadius: 8,
            fontSize: 14,
          }}
        >
          {item}
        </motion.li>
      ))}
    </motion.ul>
  );
}
