import anime from 'animejs';
import { useRef } from 'react';

export default function BasicAnimation () {
  const boxRef = useRef<HTMLDivElement>(null);
  const play = () => {
    anime({
      targets: boxRef.current,
      translateX: 250,
      rotate: '1turn',
      backgroundColor: '#ff4b5c',
      borderRadius: 30,
      duration: 1500,
      easing: 'easeInOutExpo',
      direction: 'alternate',
      loop: true,
    });
  };
  return (
    <div>
      <button
        onClick={play}
        style={{ marginBottom: 16, padding: '8px 16px', cursor: 'pointer' }}
      >
        播放 / 暂停
      </button>
      <div
        ref={boxRef}
        style={{
          width: 60,
          height: 60,
          background: '#2563eb',
          borderRadius: 4,
        }}
      />
    </div>
  );
}
