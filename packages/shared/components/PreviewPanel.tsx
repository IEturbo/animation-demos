import { ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

export default function PreviewPanel ({ children }: Props) {
  return (
    <div
      style={{
        flex: 1,
        padding: 24,
        overflow: 'auto',
        background: 'var(--bg)',
        borderRight: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 400,
      }}
    >
      {children}
    </div>
  );
}
