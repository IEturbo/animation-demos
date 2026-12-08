import { SVG } from '@svgdotjs/svg.js';
import { useEffect, useRef } from 'react';

// Two triangles with the same node count (M / L / L / Z) so SVG.js can tween
// the `d` attribute without needing the svg.morph.js plugin.
const PATH_A = 'M 40 160 L 130 40 L 220 160 Z';
const PATH_B = 'M 60 60 L 170 100 L 90 190 Z';

export default function PathMorph () {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const draw = SVG().addTo(containerRef.current).size(280, 220);
    const path = draw
      .path(PATH_A)
      .fill('#eab308')
      .stroke({ color: '#a16207', width: 2 });

    // .loop(0, true) → infinite swing (a → b → a → ...).
    const runner = path.animate(1600).attr('d', PATH_B).loop(0, true);

    return () => {
      // loop(0, true) never finishes so the timeline stays attached, but
      // optional-chain defensively (see Draw.tsx for the null-after-finish
      // case this guards against).
      runner.timeline()?.stop();
      draw.remove();
    };
  }, []);

  return <div ref={containerRef} style={{ display: 'inline-block' }} />;
}
