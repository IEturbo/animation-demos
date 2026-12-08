import { existsSync, mkdirSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

const [, , name, category = 'js', ...displayNameParts] = process.argv;
const displayName = displayNameParts.join(' ');

if (!name) {
  console.error('Usage: pnpm new-demo <package-name> [category] [Display Name...]');
  console.error('Example: pnpm new-demo pixijs canvas PixiJS');
  process.exit(1);
}

const validCategories = [
  'react',
  'js',
  'css',
  'svg',
  'vector',
  'canvas',
  'scroll',
  'physics',
  'text',
  'data',
  'native',
];
if (!validCategories.includes(category)) {
  console.error(
    `Invalid category "${category}". Must be one of: ${validCategories.join(', ')}`,
  );
  process.exit(1);
}

const pkgDir = join(root, 'packages', 'demos', name);
if (existsSync(pkgDir)) {
  console.error(`Package ${name} already exists at ${pkgDir}`);
  process.exit(1);
}

// Project encoding rule: UTF-8 no BOM + CRLF line endings.
function writeCrlf (filePath: string, content: string): void {
  const crlf = content.replace(/\r?\n/g, '\r\n');
  writeFileSync(filePath, crlf, { encoding: 'utf8' });
}

const libName =
  displayName ||
  name.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');
const demoPascal = 'Example';

mkdirSync(join(pkgDir, 'src'), { recursive: true });

writeCrlf(
  join(pkgDir, 'package.json'),
  JSON.stringify(
    {
      name: `@demos/${name}`,
      version: '0.0.0',
      type: 'module',
      main: 'index.ts',
      dependencies: { '@shared': 'workspace:*' },
      devDependencies: {
        react: '^18.2.0',
        'react-dom': '^18.2.0',
        '@types/react': '^18.2.0',
        typescript: '^5.4.0',
      },
    },
    null,
    2,
  ) + '\n',
);

writeCrlf(
  join(pkgDir, 'tsconfig.json'),
  JSON.stringify(
    {
      extends: '../../../tsconfig.base.json',
      include: ['./**/*.ts', './**/*.tsx'],
    },
    null,
    2,
  ) + '\n',
);

writeCrlf(
  join(pkgDir, 'src', `${demoPascal}.tsx`),
  `export default function ${demoPascal}() {
  return (
    <div>
      <h3>${libName} Demo</h3>
      <p>在此添加动画示例</p>
    </div>
  );
}
`,
);

writeCrlf(
  join(pkgDir, 'index.ts'),
  `import { DemoModule } from '@shared';
import ${demoPascal} from './src/${demoPascal}';

const module: DemoModule = {
  library: '${libName}',
  slug: '${name}',
  category: '${category}',
  description: 'TODO: 添加描述',
  docsUrl: 'https://example.com',
  githubUrl: 'https://github.com/example/${name}',
  demos: [
    {
      id: '${demoPascal}',
      title: '示例动画',
      description: 'TODO: 说明展示的能力',
      component: ${demoPascal},
    },
  ],
};

export default module;
`,
);

console.log(`✅ Created packages/demos/${name}`);
console.log('Next steps:');
console.log(`  1. Add your animation library to packages/demos/${name}/package.json dependencies`);
console.log(`  2. Replace src/${demoPascal}.tsx with real demos`);
console.log(`  3. Register in packages/site/src/registry.ts: import x from '@demos/${name}'`);
console.log('  4. Run: pnpm install && pnpm dev');
