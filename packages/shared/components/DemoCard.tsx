import { DemoDef } from '../types';

interface Props {
  demo: DemoDef;
  onClick: () => void;
}

export default function DemoCard ({ demo, onClick }: Props) {
  return (
    <div
      onClick={onClick}
      style={{
        padding: 16,
        border: '1px solid var(--border)',
        borderRadius: 8,
        cursor: 'pointer',
        transition: 'box-shadow 0.2s',
        background: 'var(--bg)',
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.08)')
      }
      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = 'none')}
    >
      <h3 style={{ fontSize: 15, marginBottom: 4 }}>{demo.title}</h3>
      <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
        {demo.description}
      </p>
    </div>
  );
}
