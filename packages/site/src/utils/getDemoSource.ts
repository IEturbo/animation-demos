// Collect demo source files at build time via Vite's glob feature.
// Pattern is relative to this file: `packages/site/src/utils/` → `packages/demos/`.
// Keys in the resulting map are the resolved paths relative to the file's project root.
const modules = import.meta.glob(
  '../../../demos/*/src/*.tsx',
  { query: '?raw', import: 'default', eager: true },
) as Record<string, string>;

function normalizeLibrary(library: string): string {
  return library.toLowerCase().replace(/[^a-z0-9]/g, '-');
}

export function getDemoSource(library: string, demoFile: string): string {
  const slug = normalizeLibrary(library);
  const key = Object.keys(modules).find(
    (k) => k.includes(`/demos/${slug}/`) && k.endsWith(`/${demoFile}.tsx`),
  );
  return key ? modules[key] : `// Source not found for ${library}/${demoFile}.tsx\n// Available keys:\n// ${Object.keys(modules).join('\n// ')}`;
}
