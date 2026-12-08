// Collect demo source files at build time via Vite's glob feature.
// Pattern is relative to this file: `packages/site/src/utils/` → `packages/demos/`.
// Keys in the resulting map are the resolved paths relative to the file's project root.
const modules = import.meta.glob(
  '../../../demos/*/src/*.tsx',
  { query: '?raw', import: 'default', eager: true },
) as Record<string, string>;

/**
 * @param slug - The `DemoModule.slug` value, must match the demo package directory name (e.g. "framer-motion", "animejs").
 * @param demoFile - The `DemoDef.id` value, matching the demo component's filename without extension (e.g. "FadeIn", "BasicTween").
 */
export function getDemoSource (slug: string, demoFile: string): string {
  const key = Object.keys(modules).find(
    (k) => k.includes(`/demos/${slug}/`) && k.endsWith(`/${demoFile}.tsx`),
  );
  return (
    (key && modules[key]) ??
    `// Source not found for ${slug}/${demoFile}.tsx\n// Available keys:\n// ${Object.keys(modules).join('\n// ')}`
  );
}
