import type { AnimationItem } from 'lottie-web';
import lottie from 'lottie-web';
import { useEffect, useRef, useState } from 'react';
import demoAnimation from '../assets/demo.json';

interface AnimItem {
  key: string;
  label: string;
  /** Local animation data (preferred, no network needed) or remote path. */
  animationData?: unknown;
  path?: string;
}

const SOURCES: AnimItem[] = [
  { key: 'demo', label: '内置示例', animationData: demoAnimation },
  {
    key: 'remote1',
    label: '远程·加载器',
    path: 'https://assets3.lottiefiles.com/packages/lf20_p8bku7aj.json',
  },
  {
    key: 'remote2',
    label: '远程·心跳',
    path: 'https://assets9.lottiefiles.com/packages/lf20_EPbqCo.json',
  },
];

export default function DynamicLoad () {
  const containerRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<AnimationItem | null>(null);
  const [current, setCurrent] = useState('demo');
  const [error, setError] = useState<string | null>(null);

  const load = (item: AnimItem) => {
    animRef.current?.destroy();
    setError(null);
    setCurrent(item.key);
    if (!containerRef.current) return;
    try {
      animRef.current = lottie.loadAnimation({
        container: containerRef.current,
        renderer: 'svg',
        loop: true,
        autoplay: true,
        ...(item.animationData
          ? { animationData: item.animationData as object }
          : { path: item.path }),
      });
      animRef.current.addEventListener('data_failed', () =>
        setError('动画加载失败（可能是网络问题）'),
      );
    } catch (e) {
      setError('加载异常: ' + (e as Error).message);
    }
  };

  // initial mount load
  useEffect(() => {
    load(SOURCES[0]);
    return () => animRef.current?.destroy();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const btn = (active: boolean): React.CSSProperties => ({
    marginRight: 8,
    padding: '6px 12px',
    cursor: 'pointer',
    fontWeight: active ? 700 : 400,
  });

  return (
    <div>
      {SOURCES.map((s) => (
        <button key={s.key} onClick={() => load(s)} style={btn(current === s.key)}>
          {s.label}
        </button>
      ))}
      <div ref={containerRef} style={{ width: 220, height: 220, marginTop: 16 }} />
      {error && (
        <p style={{ color: '#dc2626', fontSize: 13, marginTop: 8 }}>{error}</p>
      )}
    </div>
  );
}
