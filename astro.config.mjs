// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';
import starlightKbd from 'starlight-kbd';

// https://astro.build/config
export default defineConfig({
  site: 'https://yomine.dev',
  redirects: {
    '/guides/initial-setup/': '/getting-started/install/',
    '/reference/keybinds/': '/reference/shortcuts/',
    '/getting-started/first-session/': '/getting-started/first-card/',
    '/guides/failflows/': '/guides/troubleshooting/',
    '/guides/workflows/': '/getting-started/first-card/',
    '/guides/watch-and-mine/': '/getting-started/first-card/',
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
          { label: 'Auto mode', link: 'guides/auto-mode' },
          { label: 'Anki connections & fields', link: 'guides/anki' },
          { label: 'Frequency dictionaries', link: 'guides/frequency-dictionaries' },
          { label: 'Build a frequency dictionary', link: 'guides/frequency-analyzer' },
          { label: 'Separate profiles', link: 'guides/profiles' },
        ] },
        { label: 'Help', items: [
          { label: 'Word colors', link: 'reference/colors' },
          { label: 'Troubleshooting', link: 'guides/troubleshooting' },
          { label: 'Recover a batch', link: 'guides/batch-recovery' },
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
