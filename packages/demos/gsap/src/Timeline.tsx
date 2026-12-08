import gsap from 'gsap';
import { useRef } from 'react';

export default function Timeline () {
  const el1 = useRef<HTMLDivElement>(null);
  const el2 = useRef<HTMLDivElement>(null);
  const el3 = useRef<HTMLDivElement>(null);
  const play = () => {
    const tl = gsap.timeline();
    tl.to(el1.current, { x: 200, duration: 0.8, ease: 'power2.out' })
      .to(el2.current, { x: 200, duration: 0.8, ease: 'power2.out' }, '-=0.4')
      .to(el3.current, { x: 200, duration: 0.8, ease: 'power2.out' }, '-=0.4')
      .to(el1.current, { rotation: 360, duration: 0.5 })
      .to(
        [el2.current, el3.current],
        { scale: 1.5, duration: 0.5, stagger: 0.2 },
      );
  };
  const style = (bg: string): React.CSSProperties => ({
    width: 60,
    height: 60,
    background: bg,
    borderRadius: 8,
    marginBottom: 12,
  });
  return (
    <div>
      <button
        onClick={play}
        style={{ marginBottom: 16, padding: '8px 16px', cursor: 'pointer' }}
      >
        播放序列
      </button>
      <div ref={el1} style={style('#ef4444')} />
      <div ref={el2} style={style('#3b82f6')} />
      <div ref={el3} style={style('#22c55e')} />
    </div>
  );
}
