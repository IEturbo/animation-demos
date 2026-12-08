import { SVG } from '@svgdotjs/svg.js';
import type { Timeline } from '@svgdotjs/svg.js';
import { useEffect, useRef, useState } from 'react';

export default function TimelineDemo () {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<Timeline | null>(null);
  const [, setTick] = useState(0);

  useEffect(() => {
    if (!containerRef.current) return;
    const draw = SVG().addTo(containerRef.current).size(360, 180);
    const timeline = draw.timeline();
    tlRef.current = timeline;

    // Attach every shape to the shared timeline so their animations
    // run in sync and can be controlled together.
    draw
      .rect(40, 40)
      .move(20, 60)
      .fill('#ec4899')
      .timeline(timeline)
      .animate(900)
      .move(300, 60);
    draw
      .circle(40)
      .move(80, 60)
      .fill('#06b6d4')
      .timeline(timeline)
      .animate(900)
      .move(300, 60);
    draw
      .ellipse(40, 40)
      .move(140, 60)
      .fill('#84cc16')
      .timeline(timeline)
      .animate(900)
      .move(300, 60);

    return () => {
      timeline.stop();
      tlRef.current = null;
      draw.remove();
    };
  }, []);

  const play = () => tlRef.current?.play();
  const pause = () => tlRef.current?.pause();
  const stop = () => tlRef.current?.stop();
  const time = (v: number) => {
    tlRef.current?.time(v);
    setTick((t) => t + 1);
  };

  return (
    <div>
      <div style={{ marginBottom: 12, display: 'flex', gap: 8 }}>
        <button onClick={play} style={{ padding: '6px 12px', cursor: 'pointer' }}>
          play
        </button>
        <button onClick={pause} style={{ padding: '6px 12px', cursor: 'pointer' }}>
          pause
        </button>
        <button onClick={stop} style={{ padding: '6px 12px', cursor: 'pointer' }}>
          stop
        </button>
        <button onClick={() => time(0)} style={{ padding: '6px 12px', cursor: 'pointer' }}>
          回到起点
        </button>
        <button onClick={() => time(500)} style={{ padding: '6px 12px', cursor: 'pointer' }}>
          跳到 500ms
        </button>
      </div>
      <div ref={containerRef} style={{ display: 'inline-block' }} />
    </div>
  );
}
