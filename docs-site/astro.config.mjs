import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import catppuccin from '@catppuccin/starlight';

export default defineConfig({
  site: 'https://ghchinoy.github.io',
  base: '/repotographer',
  integrations: [
    starlight({
      title: 'repotographer',
      description: 'GitHub Repository Cartographer & Concept Graph Explorer',
      logo: {
        src: './src/assets/logo.svg',
        replacesTitle: false,
      },
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/ghchinoy/repotographer' },
      ],
      plugins: [
        catppuccin({
          dark: 'mocha-sapphire',
          light: 'latte-sapphire',
        }),
      ],
      sidebar: [
        {
          label: 'Live Interactive Demo',
          link: '/demo/',
          attrs: { target: '_blank', rel: 'noopener noreferrer' },
        },
        {
          label: 'Getting Started',
          items: [{ autogenerate: { directory: 'getting-started' } }],
        },
        {
          label: 'User Guides',
          items: [{ autogenerate: { directory: 'guides' } }],
        },
        {
          label: 'Reference',
          items: [{ autogenerate: { directory: 'reference' } }],
        },
      ],
    }),
  ],
});
