import { SVG } from '@svgdotjs/svg.js';
import { useEffect, useRef, useState } from 'react';

export default function Interaction () {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hits, setHits] = useState(0);

  useEffect(() => {
    if (!containerRef.current) return;
    const draw = SVG().addTo(containerRef.current).size(340, 180);

    const circle = draw.circle(80).move(40, 50).fill('#3b82f6').css('cursor', 'pointer');
    const rect = draw.rect(80, 80).move(180, 50).fill('#f97316').css('cursor', 'pointer');

    const clickCircle = () => {
      setHits((h) => h + 1);
      circle.animate(240).fill('#ef4444').after(() => circle.fill('#3b82f6'));
    };
    const hoverRectIn = () => rect.animate(200).size(100, 100);
    const hoverRectOut = () => rect.animate(200).size(80, 80);

    circle.on('click', clickCircle);
    rect.on('mouseover', hoverRectIn);
    rect.on('mouseout', hoverRectOut);

    return () => {
      // Each element owns a lazily-created Timeline (see svg.js v3
      // Element.timeline()). Stopping the parent Svg's timeline would not
      // reach these runners, so stop each element's own timeline to cancel
      // any in-flight animate() and its `.after()` side effect.
      circle.timeline().stop();
      rect.timeline().stop();
      circle.off('click', clickCircle);
      rect.off('mouseover', hoverRectIn);
      rect.off('mouseout', hoverRectOut);
      draw.remove();
    };
  }, []);

  return (
    <div>
      <p style={{ marginTop: 0, color: '#6b7280', fontSize: 14 }}>
        点击圆形累加计数（当前 {hits} 次）；鼠标悬停矩形会放大。
      </p>
      <div ref={containerRef} style={{ display: 'inline-block' }} />
    </div>
  );
}
