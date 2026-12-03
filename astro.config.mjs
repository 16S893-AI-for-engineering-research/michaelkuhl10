import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// https://astro.build
const base = process.env.DEV === 'true' ? '/' : '/michaelkuhl10';

export default defineConfig({
  site: 'https://16s893-ai-for-engineering-research.github.io',
  base,
  integrations: [tailwind({ applyBaseStyles: false })],
  output: 'static',
  redirects: { '/working-with-ai': `${base.replace(/\/$/, '')}/project#robot-design` },
});
