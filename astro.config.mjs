import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://getlucky.dev',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'always' },
  // pasa la clase de scope a los componentes hijos (Trebol, Wordmark con class)
  scopedStyleStrategy: 'class',
});
