import type { AnimationItem } from 'lottie-web';
import lottie from 'lottie-web';
import { useEffect, useRef, useState } from 'react';
import animationData from '../assets/demo.json';

export default function Controls () {
  const containerRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<AnimationItem | null>(null);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  useEffect(() => {
    if (!containerRef.current) return;
    animRef.current = lottie.loadAnimation({
      container: containerRef.current,
      renderer: 'svg',
      loop: true,
      autoplay: true,
      animationData,
    });
    return () => animRef.current?.destroy();
  }, []);
  const toggle = () => {
    if (!animRef.current) return;
    if (playing) animRef.current.pause();
    else animRef.current.play();
    setPlaying(!playing);
  };
  const changeSpeed = (s: number) => {
    setSpeed(s);
    animRef.current?.setSpeed(s);
  };
  const btn: React.CSSProperties = {
    marginRight: 8,
    padding: '6px 12px',
    cursor: 'pointer',
  };
  return (
    <div>
      <div ref={containerRef} style={{ width: 200, height: 200 }} />
      <div style={{ marginTop: 12 }}>
        <button onClick={toggle} style={btn}>
          {playing ? '暂停' : '播放'}
        </button>
        {[0.5, 1, 2].map((s) => (
          <button
            key={s}
            onClick={() => changeSpeed(s)}
            style={{ ...btn, fontWeight: speed === s ? 700 : 400 }}
          >
            {s}x
          </button>
        ))}
        <button
          onClick={() => animRef.current?.setDirection(-1)}
          style={btn}
        >
          ← 反向
        </button>
        <button
          onClick={() => animRef.current?.setDirection(1)}
          style={btn}
        >
          正向 →
        </button>
      </div>
    </div>
  );
}
