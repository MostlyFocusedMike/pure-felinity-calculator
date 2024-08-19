import { defineConfig } from 'vite'

import { name } from './package.json';

export default defineConfig({
  build: { outDir: name },
  base: `/projects/${name}`,
});
