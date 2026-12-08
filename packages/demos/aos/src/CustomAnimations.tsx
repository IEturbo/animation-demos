import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect, useRef } from 'react';

export default function CustomAnimations () {
  const initRef = useRef(false);
  useEffect(() => {
    if (initRef.current) return;
    AOS.init({ once: true });
    initRef.current = true;
  }, []);
  return (
    <div>
      <p
        style={{
          fontSize: 13,
          color: 'var(--text-secondary)',
          marginBottom: 12,
        }}
      >
        AOS 支持 <code>data-aos-duration</code>, <code>data-aos-easing</code>,{' '}
        <code>data-aos-anchor-placement</code> 等属性进行细粒度控制。
      </p>
      <div
        data-aos="fade-up"
        data-aos-duration="2000"
        style={{
          padding: 20,
          margin: '12px 0',
          background: '#fef3c7',
          borderRadius: 8,
          fontSize: 13,
        }}
      >
        慢速 fade-up (duration: 2000ms)
      </div>
      <div
        data-aos="fade-up"
        data-aos-duration="300"
        style={{
          padding: 20,
          margin: '12px 0',
          background: '#dbeafe',
          borderRadius: 8,
          fontSize: 13,
        }}
      >
        快速 fade-up (duration: 300ms)
      </div>
      <div
        data-aos="zoom-in"
        data-aos-easing="ease-in-out-back"
        style={{
          width: 80,
          height: 80,
          margin: '16px auto',
          background: '#e879f9',
          borderRadius: '50%',
        }}
      />
      <div
        data-aos="flip-left"
        data-aos-anchor-placement="center-bottom"
        style={{
          padding: 20,
          margin: '12px 0',
          background: '#a7f3d0',
          borderRadius: 8,
          fontSize: 13,
        }}
      >
        flip-left + anchor-placement: center-bottom
      </div>
    </div>
  );
}
