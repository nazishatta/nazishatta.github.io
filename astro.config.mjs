// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';

export default defineConfig({
	base: '/',
	site: 'https://nazishatta.github.io',
	integrations: [mdx()],
	markdown: {
		processor: unified({
			remarkPlugins: [remarkMath],
			rehypePlugins: [rehypeKatex],
		}),
		syntaxHighlight: 'shiki',
		shikiConfig: { theme: 'github-dark-default' },
	},
});
