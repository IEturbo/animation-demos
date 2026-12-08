import gsap from 'gsap';
import { useRef } from 'react';

export default function BasicTween () {
  const boxRef = useRef<HTMLDivElement>(null);
  return (
    <div>
      <button
        onClick={() =>
          gsap.to(boxRef.current, {
            x: 250,
            rotation: 360,
            duration: 1.5,
            ease: 'power2.out',
          })
        }
        style={{ marginRight: 8, padding: '8px 12px', cursor: 'pointer' }}
      >
        to()
      </button>
      <button
        onClick={() =>
          gsap.from(boxRef.current, {
            x: 250,
            opacity: 0,
            duration: 1,
            ease: 'bounce.out',
          })
        }
        style={{ marginRight: 8, padding: '8px 12px', cursor: 'pointer' }}
      >
        from()
      </button>
      <button
        onClick={() =>
          gsap.fromTo(
            boxRef.current,
            { scale: 0.3, background: '#ef4444' },
            { scale: 1.5, background: '#3b82f6', duration: 1 },
          )
        }
        style={{ padding: '8px 12px', cursor: 'pointer' }}
      >
        fromTo()
      </button>
      <div
        ref={boxRef}
        style={{
          width: 80,
          height: 80,
          background: '#3b82f6',
          borderRadius: 8,
          marginTop: 24,
        }}
      />
    </div>
  );
}
