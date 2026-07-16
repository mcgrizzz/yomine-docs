// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import catppuccin from '@catppuccin/starlight';
import tailwindcss from '@tailwindcss/vite';
import starlightKbd from 'starlight-kbd';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.yomine.dev',
  redirects: {
    '/guides/failflows/': '/reference/troubleshooting/',
    '/guides/workflows/': '/',
    '/reference/improve-docs/': '/',
  },
  integrations: [
    starlight({
      title: 'Yomine Docs',
      customCss: ['./src/styles/global.css'],
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/mcgrizzz/Yomine',
        },
      ],
      sidebar: [
        {
          label: 'Getting Started',
          autogenerate: { directory: 'getting-started' },
        },
        {
          label: 'Guides',
          autogenerate: { directory: 'guides' },
        },
        {
          label: 'Reference',
          autogenerate: { directory: 'reference' },
        },
      ],
      plugins: [
        catppuccin(),
        starlightKbd({
          globalPicker: false,
          types: [
            {
              id: 'windows',
              label: 'Windows',
              detector: 'windows',
              default: true,
            },
            { id: 'mac', label: 'macOS', detector: 'apple' },
            { id: 'linux', label: 'Linux', detector: 'linux' },
          ],
        }),
      ],
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
