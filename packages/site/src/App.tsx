import { CategorySidebar } from '@shared';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { categories } from './categories';
import { allModules } from './registry';

export default function App () {
  const navigate = useNavigate();
  const location = useLocation();
  const path = location.pathname;
  const rawLib = path.match(/\/library\/([^/]+)/)?.[1];
  const rawDemo = path.match(/\/library\/[^/]+\/([^/]+)/)?.[1];
  const activeLibrary = rawLib ? decodeURIComponent(rawLib) : undefined;
  const activeDemo = rawDemo ? decodeURIComponent(rawDemo) : undefined;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <header
        style={{
          height: 'var(--header-height)',
          display: 'flex',
          alignItems: 'center',
          padding: '0 24px',
          borderBottom: '1px solid var(--border)',
          fontSize: 16,
          fontWeight: 600,
          flexShrink: 0,
        }}
      >
        Animation Demos Showcase
      </header>
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        <CategorySidebar
          modules={allModules}
          categories={categories}
          activeLibrary={activeLibrary}
          activeDemo={activeDemo}
          onNavigate={navigate}
        />
        <main style={{ flex: 1, overflow: 'auto' }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
