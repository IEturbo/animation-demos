import { CSSTransition } from 'react-transition-group';
import { useState } from 'react';

// react-transition-group 不产生全局副作用：CSSTransition 内部只依赖
// 组件挂载/卸载与 setTimeout(timeout)，卸载时会自动 clearTimeout。
export default function Fade () {
  const [show, setShow] = useState(true);
  return (
    <div>
      <style>{`
        .rtg-fade-box {
          width: 120px;
          height: 120px;
          background: #3b82f6;
          border-radius: 12px;
        }
        .rtg-fade-enter { opacity: 0.01; }
        .rtg-fade-enter-active { opacity: 1; transition: opacity 300ms ease-in; }
        .rtg-fade-exit { opacity: 1; }
        .rtg-fade-exit-active { opacity: 0.01; transition: opacity 300ms ease-out; }
      `}</style>
      <button
        onClick={() => setShow(!show)}
        style={{ marginBottom: 16, padding: '8px 16px', cursor: 'pointer' }}
      >
        {show ? '隐藏' : '显示'}
      </button>
      <CSSTransition in={show} timeout={300} classNames="rtg-fade" unmountOnExit>
        <div className="rtg-fade-box" />
      </CSSTransition>
    </div>
  );
}
