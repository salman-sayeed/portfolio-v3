// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import { satteri } from '@astrojs/markdown-satteri';
import { caseStudySections } from './src/lib/case-study-sections.ts';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.salmansayeed.dev',
  // Astro's Fonts API: generates @font-face, fallback metrics and preload links,
  // and serves every font file from our own domain (no third-party requests).
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Satoshi',
      cssVariable: '--font-satoshi',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [
          { src: ['./src/assets/fonts/Satoshi-Variable.woff2'], weight: '300 900', style: 'normal' },
          { src: ['./src/assets/fonts/Satoshi-VariableItalic.woff2'], weight: '300 900', style: 'italic' },
        ],
      },
    },
    {
      // Downloaded from Fontsource at build time, then self-hosted.
      provider: fontProviders.fontsource(),
      name: 'JetBrains Mono',
      cssVariable: '--font-jetbrains',
      weights: [400, 500],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['ui-monospace', 'monospace'],
    },
  ],
  markdown: {
    // Astro's default Markdown engine, plus a plugin that wraps each "##" section
    // (and "###" hard parts) so the case-study page can lay them out.
    processor: satteri({ hastPlugins: [caseStudySections] }),
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
