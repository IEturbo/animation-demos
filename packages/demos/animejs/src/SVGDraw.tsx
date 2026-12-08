import anime from 'animejs';
import { useEffect } from 'react';

export default function SVGDraw () {
  useEffect(() => {
    anime({
      targets: '.svg-path',
      strokeDashoffset: [anime.setDashoffset, 0],
      duration: 2000,
      easing: 'easeInOutSine',
      delay: anime.stagger(300),
      direction: 'alternate',
      loop: true,
    });
  }, []);
  return (
    <svg viewBox="0 0 300 200" width={300} height={200}>
      <path
        className="svg-path"
        d="M50 150 Q150 20 250 150"
        fill="none"
        stroke="#3b82f6"
        strokeWidth={3}
        strokeDasharray={600}
      />
      <path
        className="svg-path"
        d="M50 100 C100 50 200 150 250 100"
        fill="none"
        stroke="#ef4444"
        strokeWidth={2}
        strokeDasharray={600}
      />
      <circle
        className="svg-path"
        cx={150}
        cy={100}
        r={50}
        fill="none"
        stroke="#22c55e"
        strokeWidth={2}
        strokeDasharray={400}
      />
    </svg>
  );
}
