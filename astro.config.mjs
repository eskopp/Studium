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
      name: 'studium-look',
      hooks: {
        'astro:config:setup': ({ injectScript }) => {
          injectScript('page-ssr', `import '/src/styles/site.css';`);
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
      menu: [
        { label: 'Skripte', href: 'https://skripte.erikskopp.de/' },
        { label: 'Labor', href: 'https://labor.erikskopp.de/' },
      ],
      footerLinks: [{ label: 'Datenschutz', href: '/datenschutz/' }],
      editUrl: 'https://github.com/eskopp/Studium/edit/main/',
    }),
    mdx(),
  ],
});
