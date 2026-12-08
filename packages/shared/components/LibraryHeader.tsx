import { DemoModule } from '../types';

interface Props {
  module: DemoModule;
}

export default function LibraryHeader ({ module }: Props) {
  return (
    <div
      style={{
        padding: '12px 24px',
        borderBottom: '1px solid var(--border)',
        background: 'var(--bg-secondary)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <h2 style={{ fontSize: 18, margin: 0 }}>{module.library}</h2>
        <a
          href={module.docsUrl}
          target="_blank"
          rel="noreferrer"
          style={{
            fontSize: 13,
            color: 'var(--primary)',
            textDecoration: 'none',
          }}
        >
          文档
        </a>
        <a
          href={module.githubUrl}
          target="_blank"
          rel="noreferrer"
          style={{
            fontSize: 13,
            color: 'var(--primary)',
            textDecoration: 'none',
          }}
        >
          GitHub
        </a>
      </div>
      <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>
        {module.description}
      </p>
    </div>
  );
}
