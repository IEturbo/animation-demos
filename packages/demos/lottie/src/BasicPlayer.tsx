import lottie from 'lottie-web';
import { useEffect, useRef } from 'react';
import animationData from '../assets/demo.json';

export default function BasicPlayer () {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!containerRef.current) return;
    const anim = lottie.loadAnimation({
      container: containerRef.current,
      renderer: 'svg',
      loop: true,
      autoplay: true,
      animationData,
    });
    return () => anim.destroy();
  }, []);
  return <div ref={containerRef} style={{ width: 200, height: 200 }} />;
}
