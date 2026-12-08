import { useParams, useNavigate } from 'react-router-dom';
import { LibraryHeader, DemoCard } from '@shared';
import { allModules } from '../registry';

export default function Library() {
  const { library } = useParams<{ library: string }>();
  const navigate = useNavigate();
  const mod = allModules.find((m) => m.library === library);

  if (!mod) return <div style={{ padding: 24 }}>未找到该库</div>;

  return (
    <div>
      <LibraryHeader module={mod} />
      <div
        style={{
          padding: 24,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: 12,
        }}
      >
        {mod.demos.map((demo) => (
          <DemoCard
            key={demo.id}
            demo={demo}
            onClick={() => navigate(`/library/${library}/${demo.id}`)}
          />
        ))}
      </div>
    </div>
  );
}
