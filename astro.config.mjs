// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';
import starlightKbd from 'starlight-kbd';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.yomine.dev',
  redirects: {
    '/guides/failflows/': '/guides/troubleshooting/',
    '/guides/workflows/': '/getting-started/first-session/',
    '/guides/watch-and-mine/': '/getting-started/first-session/',
    '/guides/mining-results/': '/reference/results/',
    '/reference/troubleshooting/': '/guides/troubleshooting/',
    '/reference/improve-docs/': 'https://github.com/mcgrizzz/Yomine/issues',
  },
  integrations: [
    starlight({
      title: 'Yomine Docs',
      customCss: ['./src/styles/global.css'],
      components: { Hero: './src/components/DocsHero.astro' },
      editLink: { baseUrl: 'https://github.com/mcgrizzz/yomine-docs/edit/main/' },
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/mcgrizzz/Yomine',
        },
      ],
      sidebar: [
        { label: 'Start here', items: [
          { label: 'Install Yomine', link: 'getting-started/install' },
          { label: 'New to mining?', link: 'getting-started/setup' },
          { label: 'Connect your setup', link: 'getting-started/connect' },
          { label: 'Mine your first cards', link: 'getting-started/first-card' },
        ] },
        { label: 'Mine from', items: [
          { label: 'Local video', link: 'guides/local-media' },
          { label: 'Browser video', link: 'guides/players' },
          { label: 'Book or text', link: 'guides/books' },
        ] },
        { label: 'Do more', collapsed: true, items: [
          { label: 'Mining queue', link: 'guides/mining' },
          { label: 'Automatic picks', link: 'guides/auto-mode' },
          { label: 'Frequency dictionaries', link: 'guides/frequency-dictionaries' },
          { label: 'Build a frequency dictionary', link: 'guides/frequency-analyzer' },
          { label: 'Separate profiles', link: 'guides/profiles' },
        ] },
        { label: 'Help', items: [
          { label: 'Recover a batch', link: 'guides/batch-recovery' },
          { label: 'Troubleshooting', link: 'guides/troubleshooting' },
        ] },
        { label: 'Reference', collapsed: true, autogenerate: { directory: 'reference' } },
        { label: 'How it works', collapsed: true, autogenerate: { directory: 'explanation' } },
      ],
      plugins: [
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
