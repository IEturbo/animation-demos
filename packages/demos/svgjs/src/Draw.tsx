import { SVG } from '@svgdotjs/svg.js';
import { useEffect, useRef } from 'react';

export default function Draw () {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const draw = SVG().addTo(containerRef.current).size(340, 200);
    draw.rect(60, 60).move(20, 20).fill('#ef4444');
    draw.circle(60).move(100, 20).fill('#3b82f6');
    draw
      .polygon([[180, 20], [240, 20], [240, 80], [180, 80], [210, 50]])
      .fill('#10b981');

    // Chain an animation: the purple rect slides right and grows.
    const runner = draw
      .rect(60, 60)
      .move(20, 120)
      .fill('#a855f7')
      .animate(1200)
      .move(240, 120)
      .size(80, 40);

    return () => {
      // A one-shot Runner's timeline is set to null by svg.js once the
      // animation finishes (Timeline.unschedule calls runner.timeline(null)),
      // so runner.timeline() can be null here even though the .d.ts types it
      // as non-nullable. Optional-chain: skip stop when already finished.
      runner.timeline()?.stop();
      draw.remove();
    };
  }, []);

  return <div ref={containerRef} style={{ display: 'inline-block' }} />;
}
