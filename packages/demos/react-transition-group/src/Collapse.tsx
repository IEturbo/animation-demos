import { CSSTransition } from 'react-transition-group';
import { useState } from 'react';

export default function Collapse () {
  const [open, setOpen] = useState(true);
  return (
    <div>
      <style>{`
        .rtg-collapse-box {
          overflow: hidden;
          background: #eef2ff;
          border-radius: 8px;
          transition: height 280ms ease;
        }
        .rtg-collapse-inner { padding: 12px 16px; color: #3730a3; }
      `}</style>
      <button
        onClick={() => setOpen(!open)}
        style={{ marginBottom: 12, padding: '8px 16px', cursor: 'pointer' }}
      >
        {open ? '收起' : '展开'}
      </button>
      <CSSTransition
        in={open}
        timeout={280}
        classNames="rtg-collapse"
        unmountOnExit
        onEnter={(node: HTMLElement) => {
          node.style.height = '0px';
        }}
        onEntering={(node: HTMLElement) => {
          node.style.height = `${node.scrollHeight}px`;
        }}
        onEntered={(node: HTMLElement) => {
          node.style.height = 'auto';
        }}
        onExit={(node: HTMLElement) => {
          node.style.height = `${node.scrollHeight}px`;
        }}
        onExiting={(node: HTMLElement) => {
          node.style.height = '0px';
        }}
      >
        <div className="rtg-collapse-box">
          <div className="rtg-collapse-inner">
            <p style={{ margin: 0 }}>
              折叠内容：CSSTransition 支持 onEnter / onEntering / onExit / onExiting
              生命周期回调，可在其中手动操作 DOM 尺寸，实现高度自适应动画。
            </p>
          </div>
        </div>
      </CSSTransition>
    </div>
  );
}
