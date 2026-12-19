import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
	if (!context.site) throw new Error("A site URL is required to generate the RSS feed.");
	const insights = await getCollection('insights', ({ data }) => data.published);
	const tutorials = await getCollection('tutorials', ({ data }) => data.published);
	const items = [
		...insights.map((entry) => ({ ...entry.data, link: `/insights/${entry.id}/` })),
		...tutorials.map((entry) => ({ ...entry.data, link: `/tutorials/${entry.id}/` })),
	].sort((first, second) => second.pubDate.valueOf() - first.pubDate.valueOf());

	return rss({
		title: 'Nazish Atta | Research Insights & Technical Tutorials',
		description: 'Source-cited research insights and technical tutorials in data science, AI/ML, and trustworthy AI.',
		site: context.site,
		items,
		customData: '<language>en-us</language>',
	});
}