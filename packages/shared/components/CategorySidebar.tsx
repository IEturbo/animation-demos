import { DemoModule, CategoryDef } from '../types';

interface Props {
  modules: DemoModule[];
  categories: CategoryDef[];
  activeLibrary?: string;
  activeDemo?: string;
  onNavigate: (path: string) => void;
}

export default function CategorySidebar({
  modules,
  categories,
  activeLibrary,
  activeDemo,
  onNavigate,
}: Props) {
  const sorted = [...categories].sort((a, b) => a.order - b.order);
  return (
    <nav
      style={{
        width: 'var(--sidebar-width)',
        height: 'calc(100vh - var(--header-height))',
        overflow: 'auto',
        borderRight: '1px solid var(--border)',
        padding: '16px 0',
        background: 'var(--bg-secondary)',
        flexShrink: 0,
      }}
    >
      {sorted.map((cat) => {
        const catModules = modules.filter((m) => m.category === cat.key);
        if (catModules.length === 0) return null;
        return (
          <div key={cat.key} style={{ marginBottom: 16 }}>
            <div
              style={{
                padding: '4px 16px',
                fontSize: 12,
                fontWeight: 600,
                color: 'var(--text-secondary)',
                textTransform: 'uppercase',
              }}
            >
              {cat.label}
            </div>
            {catModules.map((mod) => (
              <div key={mod.library}>
                <div
                  onClick={() => onNavigate(`/library/${mod.library}`)}
                  style={{
                    padding: '6px 16px 6px 24px',
                    cursor: 'pointer',
                    fontSize: 14,
                    color:
                      activeLibrary === mod.library
                        ? 'var(--primary)'
                        : 'var(--text)',
                    fontWeight: activeLibrary === mod.library ? 600 : 400,
                    background:
                      activeLibrary === mod.library
                        ? 'rgba(37,99,235,0.06)'
                        : 'transparent',
                  }}
                >
                  {mod.library}
                </div>
                {activeLibrary === mod.library &&
                  mod.demos.map((demo) => (
                    <div
                      key={demo.id}
                      onClick={() =>
                        onNavigate(`/library/${mod.library}/${demo.id}`)
                      }
                      style={{
                        padding: '4px 16px 4px 40px',
                        cursor: 'pointer',
                        fontSize: 13,
                        color:
                          activeDemo === demo.id
                            ? 'var(--primary)'
                            : 'var(--text-secondary)',
                      }}
                    >
                      {demo.title}
                    </div>
                  ))}
              </div>
            ))}
          </div>
        );
      })}
    </nav>
  );
}
