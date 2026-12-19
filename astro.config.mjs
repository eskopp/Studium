// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import astrostudium from 'astrostudium';
import redirects from './redirects.json' with { type: 'json' };

export default defineConfig({
  site: 'https://studium.erikskopp.de',
  redirects,
  integrations: [
    {
      name: 'studium-google-tag-manager',
      hooks: {
        'astro:config:setup': ({ command, injectScript }) => {
          if (command !== 'build') return;
          injectScript('page', `
            if (location.hostname === 'studium.erikskopp.de') {
              window.dataLayer = window.dataLayer || [];
              window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
              const script = document.createElement('script');
              script.async = true;
              script.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-KMRPJ8Q9';
              document.head.append(script);
            }
          `);
        },
      },
    },
    {
      name: 'studium-applets',
      hooks: {
        'astro:config:setup': ({ injectScript }) => {
          injectScript('page', `import '/src/applets/loader.ts';`);
        },
      },
    },
    sitemap(),
    astrostudium({
      name: 'Technische Physik',
      logo: '/logo.svg',
      menu: [],
      footerLinks: [{ label: 'Datenschutz', href: '/datenschutz/' }],
      editUrl: 'https://github.com/eskopp/Studium/edit/main/',
    }),
    mdx(),
  ],
});
