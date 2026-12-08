import { ReactNode } from 'react';
import CodePanel from './CodePanel';
import PreviewPanel from './PreviewPanel';

interface Props {
  preview: ReactNode;
  code: string;
  language?: string;
}

export default function DemoLayout ({ preview, code, language }: Props) {
  return (
    <div style={{ display: 'flex', height: '100%', position: 'relative' }}>
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        <PreviewPanel>{preview}</PreviewPanel>
      </div>
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        <CodePanel code={code} language={language} />
      </div>
    </div>
  );
}
