import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeCallouts from './src/plugins/rehype-callouts.mjs';
import rehypeCodeBlocks from './src/plugins/rehype-code-blocks.mjs';

// 本地默认用主域名；部署到子域名时在 Vercel 里设置 SITE_URL。
const site = process.env.SITE_URL || 'https://www.251890411.xyz';

export default defineConfig({
  site,
  output: 'static',
  integrations: [sitemap()],
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [
        rehypeCallouts,
        rehypeCodeBlocks,
        [
          rehypeKatex,
          {
            strict: false,
            throwOnError: false,
            output: 'html',
          },
        ],
      ],
    }),
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark-dimmed',
      },
      defaultColor: 'light',
      wrap: true,
    },
  },
  build: {
    inlineStylesheets: 'auto',
  },
});
