import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect, useRef } from 'react';

const dirs = [
  'fade-right',
  'fade-left',
  'slide-up',
  'slide-down',
  'zoom-in-right',
  'zoom-in-left',
] as const;

export default function DirectionalAnimations () {
  const initRef = useRef(false);
  useEffect(() => {
    if (initRef.current) return;
    AOS.init({ duration: 700, once: true });
    initRef.current = true;
  }, []);
  return (
    <div>
      <p
        style={{
          fontSize: 13,
          color: 'var(--text-secondary)',
          marginBottom: 12,
        }}
      >
        配合 <code>data-aos-delay</code> 制造交错入场效果。刷新页面或切换 demo
        可重新触发。
      </p>
      {dirs.map((anim, i) => (
        <div
          key={anim}
          data-aos={anim}
          data-aos-delay={i * 100}
          style={{
            padding: 16,
            margin: '10px 0',
            background: `hsl(${200 + i * 25}, 70%, 82%)`,
            borderRadius: 8,
            fontSize: 13,
          }}
        >
          <code>{`data-aos="${anim}"`}</code> &nbsp; delay: {i * 100}ms
        </div>
      ))}
    </div>
  );
}
