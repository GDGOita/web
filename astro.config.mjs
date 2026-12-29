import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://gdg.oitan.jp',
  integrations: [sitemap()],
});
