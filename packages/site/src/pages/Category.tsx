import { useParams, useNavigate } from 'react-router-dom';
import { allModules } from '../registry';
import { categories } from '../categories';

export default function Category() {
  const { category } = useParams<{ category: string }>();
  const navigate = useNavigate();
  const libs = allModules.filter((m) => m.category === category);
  const label =
    categories.find((c) => c.key === category)?.label ?? category ?? '';

  if (libs.length === 0) return <div style={{ padding: 24 }}>该分类暂无库</div>;

  return (
    <div style={{ padding: 24 }}>
      <h1 style={{ fontSize: 20, marginBottom: 16 }}>{label}</h1>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: 12,
        }}
      >
        {libs.map((lib) => (
          <div
            key={lib.library}
            onClick={() => navigate(`/library/${lib.library}`)}
            style={{
              padding: 16,
              border: '1px solid var(--border)',
              borderRadius: 8,
              cursor: 'pointer',
              background: 'var(--bg-secondary)',
            }}
          >
            <h3 style={{ fontSize: 15 }}>{lib.library}</h3>
            <p
              style={{
                fontSize: 13,
                color: 'var(--text-secondary)',
                marginTop: 4,
              }}
            >
              {lib.description}
            </p>
            <span style={{ fontSize: 12, color: 'var(--primary)' }}>
              {lib.demos.length} 个示例
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
