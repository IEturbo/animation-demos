import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Subpath imports like `@shared/types` and `@shared/styles/base.css` require
// an explicit alias — the workspace symlink alone doesn't route non-JS assets.
// Regex aliases keep the bare specifier `@shared` pointing to the barrel file
// while letting `@shared/*` resolve to real paths inside packages/shared.
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      {
        find: /^@shared$/,
        replacement: path.resolve(__dirname, '../shared/index.ts'),
      },
      {
        find: /^@shared\//,
        replacement: path.resolve(__dirname, '../shared') + '/',
      },
      {
        find: /^@demos\//,
        replacement: path.resolve(__dirname, '../demos/') + '',
      },
    ],
  },
});
