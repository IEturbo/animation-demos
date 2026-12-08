import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect, useRef } from 'react';

const animations = ['fade', 'fade-up', 'fade-down', 'zoom-in', 'flip-up'] as const;

export default function FadeAnimations () {
  const initRef = useRef(false);
  useEffect(() => {
    if (initRef.current) return;
    AOS.init({ duration: 800, once: true, easing: 'ease-out' });
    initRef.current = true;
  }, []);
  const replay = () => {
    // AOS.refreshHard() re-scans the DOM and re-applies the initial
    // animation state to every [data-aos] element under the hood.
    AOS.refreshHard();
  };
  return (
    <div>
      <button
        onClick={replay}
        style={{ marginBottom: 12, padding: '8px 16px', cursor: 'pointer' }}
      >
        重新播放动画
      </button>
      <p
        style={{
          fontSize: 13,
          color: 'var(--text-secondary)',
          marginBottom: 12,
        }}
      >
        AOS 通过 data-aos 属性声明动画，加载时视口内元素自动入场；下方每个卡片使用不同
        animation 名。
      </p>
      {animations.map((anim, i) => (
        <div
          key={anim}
          data-aos={anim}
          data-aos-delay={i * 100}
          style={{
            padding: 16,
            margin: '10px 0',
            background: `hsl(${i * 60}, 65%, 82%)`,
            borderRadius: 8,
            fontSize: 13,
          }}
        >
          <code>{`data-aos="${anim}"`}</code>
        </div>
      ))}
    </div>
  );
}
