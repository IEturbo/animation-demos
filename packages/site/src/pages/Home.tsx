import { useNavigate } from 'react-router-dom';
import { categories } from '../categories';
import { allModules } from '../registry';

export default function Home () {
  const navigate = useNavigate();
  return (
    <div style={{ padding: 32 }}>
      <h1 style={{ fontSize: 24, marginBottom: 8 }}>Animation Demos</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 32 }}>
        所有主流开源动画库的交互式示例集合
      </p>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: 16,
        }}
      >
        {categories.map((cat) => {
          const libs = allModules.filter((m) => m.category === cat.key);
          if (libs.length === 0) return null;
          return (
            <div
              key={cat.key}
              onClick={() => navigate(`/category/${cat.key}`)}
              style={{
                padding: 20,
                border: '1px solid var(--border)',
                borderRadius: 10,
                cursor: 'pointer',
                background: 'var(--bg-secondary)',
              }}
            >
              <h3 style={{ fontSize: 16, marginBottom: 8 }}>{cat.label}</h3>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                {libs.map((l) => l.library).join(', ')}
              </p>
              <span
                style={{
                  fontSize: 12,
                  color: 'var(--primary)',
                  marginTop: 8,
                  display: 'inline-block',
                }}
              >
                {libs.length} 个库 ·{' '}
                {libs.reduce((n, l) => n + l.demos.length, 0)} 个示例
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
