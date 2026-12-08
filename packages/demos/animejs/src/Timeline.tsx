import anime from 'animejs';
import { useRef } from 'react';

export default function Timeline () {
  const a = useRef<HTMLDivElement>(null);
  const b = useRef<HTMLDivElement>(null);
  const c = useRef<HTMLDivElement>(null);
  const play = () => {
    anime
      .timeline({ easing: 'easeOutExpo' })
      .add({ targets: a.current, translateX: 200, duration: 800 })
      .add({ targets: b.current, translateY: -80, duration: 600 }, '-=400')
      .add(
        { targets: c.current, scale: 2, rotate: 180, duration: 700 },
        '-=400',
      );
  };
  const dot = (bg: string): React.CSSProperties => ({
    width: 40,
    height: 40,
    background: bg,
    borderRadius: '50%',
    marginBottom: 8,
  });
  return (
    <div>
      <button
        onClick={play}
        style={{ marginBottom: 16, padding: '8px 16px', cursor: 'pointer' }}
      >
        播放
      </button>
      <div ref={a} style={dot('#ef4444')} />
      <div ref={b} style={dot('#3b82f6')} />
      <div ref={c} style={dot('#f59e0b')} />
    </div>
  );
}
