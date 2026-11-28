import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE_URL } from './src/data/site';

export default defineConfig({
  site: SITE_URL,
  integrations: [sitemap()],
  build: { inlineStylesheets: 'always' },
  // pasa la clase de scope a los componentes hijos (Trebol, Wordmark con class)
  scopedStyleStrategy: 'class',
});
