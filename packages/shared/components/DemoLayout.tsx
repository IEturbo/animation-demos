import { ReactNode } from 'react';
import CodePanel from './CodePanel';

interface Props {
  preview: ReactNode;
  code: string;
  language?: string;
}

export default function DemoLayout({ preview, code, language }: Props) {
  return (
    <div style={{ display: 'flex', height: '100%', position: 'relative' }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {preview}
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <CodePanel code={code} language={language} />
      </div>
    </div>
  );
}
