import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { sitemapSerialize } from './src/config/sitemap.ts';
import { SITE_URL } from './config/site.mjs';
import { remarkAffiliate } from './scripts/remark-affiliate.mjs';
import { remarkContentPlaceholders } from './scripts/remark-content-placeholders.mjs';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  redirects: {
    '/contact/': '/go/',
    '/support/': '/',
    '/cheats/': '/',
    '/cheats/lite/': '/',
    '/cheats/pro/': '/',
    '/cheats/elite/': '/',
    '/cheats/compare/': '/',
    '/best-mw4-cheats/': '/',
    '/best-cheats/': '/',
    '/mw4-cheats/': '/',
    '/pricing/': '/',
    '/cloud-dma/': '/apex-legends-cloud-dma/',
    '/hwid-spoofer/': '/apex-legends-hwid-spoofer/',
    '/skin-changer-cheats/': '/apex-legends-skin-changer/',
    '/game-accounts/': '/apex-legends-game-accounts/',
    '/trainer-alternatives/': '/',
    '/faq/': '/blog/',
    '/review/': '/apex-legends-cheats-review/',
    '/guides/cloud-dma-setup/': '/blog/what-is-cloud-dma/',
    '/cloud-dma-setup/': '/blog/what-is-cloud-dma/',
    '/guides/system-requirements/': '/blog/what-is-cloud-dma/',
    '/system-requirements/': '/blog/what-is-cloud-dma/',
    '/features/': '/blog/what-is-apex-legends-aimbot/',
    '/aim/': '/blog/what-is-apex-legends-aimbot/',
    '/esp/': '/blog/apex-legends-esp-explained/',
    '/aimbot/': '/blog/what-is-apex-legends-aimbot/',
    '/weapon-control/': '/blog/what-is-apex-legends-aimbot/',
    '/requirements/': '/blog/what-is-cloud-dma/',
    '/r6-esp/': '/blog/apex-legends-esp-explained/',
    '/r6-aimbot/': '/blog/what-is-apex-legends-aimbot/',
    '/r6-cheat-pricing/': '/',
    '/r6-cheat-requirements/': '/blog/what-is-cloud-dma/',
    '/feature-a/': '/blog/what-is-apex-legends-aimbot/',
    '/feature-b/': '/blog/apex-legends-esp-explained/',
    '/blog/cheat-setup-guide/': '/blog/what-is-cloud-dma/',
    '/blog/cheat-features/': '/blog/what-is-apex-legends-aimbot/',
    '/blog/esp-explained/': '/blog/apex-legends-esp-explained/',
    '/blog/anti-cheat-detection/': '/blog/apex-legends-javelin-anticheat-explained/',
    '/blog/mw4-cheat-features/': '/blog/what-is-apex-legends-aimbot/',
    '/blog/mw4-cheat-setup-guide/': '/blog/what-is-cloud-dma/',
    '/blog/mw4-esp-explained/': '/blog/apex-legends-esp-explained/',
    '/blog/mw4-ricochet-detection/': '/blog/apex-legends-javelin-anticheat-explained/',
    '/forum/cheat-compatibility/': '/forum/apex-cloud-dma-compatibility/',
    '/forum/cheat-detection/': '/forum/apex-cheat-detection-reports/',
    '/forum/cheat-troubleshooting/': '/forum/apex-ban-appeal-questions/',
    '/forum/mw4-cheat-compatibility/': '/forum/apex-cloud-dma-compatibility/',
    '/forum/mw4-cheat-detection/': '/forum/apex-cheat-detection-reports/',
    '/forum/mw4-cheat-troubleshooting/': '/forum/apex-ban-appeal-questions/',
  },
  markdown: {
    remarkPlugins: [remarkContentPlaceholders, remarkAffiliate],
  },
  compressHTML: true,
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
  devToolbar: {
    enabled: false,
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/go/'),
      serialize: sitemapSerialize,
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    server: {
      watch: {
        ignored: ['**/unslop/**'],
      },
    },
    build: {
      cssMinify: true,
      minify: 'esbuild',
      target: 'es2022',
      modulePreload: { polyfill: false },
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/gsap')) return 'vendor-gsap';
            if (id.includes('node_modules/lenis')) return 'vendor-lenis';
          },
        },
      },
    },
  },
  build: {
    inlineStylesheets: 'auto',
  },
});