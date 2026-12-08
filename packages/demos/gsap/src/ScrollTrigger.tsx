import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';

gsap.registerPlugin(ScrollTrigger);

export default function ScrollTriggerDemo () {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.scroll-item').forEach((el, i) => {
        gsap.from(el, {
          opacity: 0,
          x: i % 2 === 0 ? -100 : 100,
          duration: 0.8,
          scrollTrigger: {
            trigger: el,
            scroller: containerRef.current ?? undefined,
            start: 'top 90%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);
  return (
    <div
      ref={containerRef}
      style={{ height: 400, overflow: 'auto', padding: 16 }}
    >
      <p style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
        向下滚动查看效果 ↓
      </p>
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className="scroll-item"
          style={{
            padding: 24,
            margin: '16px 0',
            background: `hsl(${i * 45}, 70%, 85%)`,
            borderRadius: 8,
            fontSize: 14,
          }}
        >
          Section {i + 1}
        </div>
      ))}
    </div>
  );
}
