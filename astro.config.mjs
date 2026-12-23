import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import linksValidator from 'starlight-links-validator';

// FSM's copper, from the site's palette.
const copper = /--sl-color-accent-high: (#\w+)/.exec(readFileSync(new URL('./src/styles/site.css', import.meta.url), 'utf8'))[1];

export default defineConfig({
  site: 'https://factorio-stack-manager.com',
  integrations: [
    starlight({
      title: 'Factorio Stack Manager',
      description: 'Run many Factorio servers on one machine, and keep them and their mods up to date.',
      logo: { src: './src/logo.svg', alt: '' },
      favicon: '/favicon.svg',
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/BrennanWoodbury/factorio-stack-manager' },
      ],
      head: [
        // The picture under a link posted on Discord and elsewhere, and the color of the bar beside it.
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://factorio-stack-manager.com/link-preview.png' } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        { tag: 'meta', attrs: { property: 'og:image:alt', content: "Factorio Stack Manager's dashboard, with several servers running" } },
        { tag: 'meta', attrs: { name: 'theme-color', content: copper } },
        // Counts visits, without cookies: Cloudflare Web Analytics. The token only names the site, so it isn't a secret.
        {
          tag: 'script',
          attrs: {
            type: 'module',
            src: 'https://static.cloudflareinsights.com/beacon.min.js',
            'data-cf-beacon': '{"token": "3829c946a144438783924872fddbc1a0"}',
          },
        },
      ],
      customCss: ['@fontsource/barlow-semi-condensed/600.css', './src/styles/site.css'],
      components: {
        SiteTitle: './src/components/SiteTitle.astro',
        PageTitle: './src/components/PageTitle.astro',
        Sidebar: './src/components/Sidebar.astro',
        SocialIcons: './src/components/SocialIcons.astro',
        Footer: './src/components/Footer.astro',
        ThemeProvider: './src/components/ThemeProvider.astro',
      },
      // Fails the build on a broken link or a heading that no longer exists.
      plugins: [linksValidator({ errorOnLocalLinks: false })],
      routeMiddleware: './src/routeData.ts',
      // Each group is a tab.
      sidebar: [
        {
          label: 'Features',
          items: [
            'features/server-dashboard',
            'features/world',
            'features/creating-servers',
            'features/maps',
            'features/server-templates',
            'features/mods',
            'features/updates-and-restarts',
            'features/saves',
            'features/console-and-history',
            'features/server-settings',
            'features/networking',
            'features/managing-fsm',
          ],
        },
        {
          label: 'Get started',
          items: ['get-started/docker-compose', 'get-started/unraid', 'get-started/first-server', 'get-started/connect'],
        },
        { label: 'Guides', items: ['guides/mods', 'guides/updates', 'guides/console', 'guides/saves', 'guides/existing-world'] },
        {
          label: 'Reference',
          items: [
            'reference/troubleshooting',
            'reference/image-tags',
            'reference/upgrading',
            'reference/upgrading-to-2-4',
            'reference/environment-variables',
            'reference/usage-statistics',
            'reference/multiple-fsms',
            'reference/api',
            'reference/api-routes',
          ],
        },
      ],
    }),
  ],
});
