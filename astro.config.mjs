import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import linksValidator from 'starlight-links-validator';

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
      // Counts visits, without cookies: Cloudflare Web Analytics. The token only names the site, so it isn't a secret.
      head: [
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
