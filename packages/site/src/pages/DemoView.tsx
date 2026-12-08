import { DemoLayout, LibraryHeader } from '@shared';
import { useParams } from 'react-router-dom';
import { allModules } from '../registry';
import { getDemoSource } from '../utils/getDemoSource';

export default function DemoView () {
  const { library, demoId } = useParams<{ library: string; demoId: string }>();
  const mod = allModules.find((m) => m.slug === library);
  const demo = mod?.demos.find((d) => d.id === demoId);

  if (!mod || !demo) return <div style={{ padding: 24 }}>未找到该 Demo</div>;

  const demoSource = getDemoSource(mod.slug, demo.id);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <LibraryHeader module={mod} />
      <div style={{ flex: 1, overflow: 'hidden' }}>
        <DemoLayout preview={<demo.component />} code={demoSource} />
      </div>
    </div>
  );
}
