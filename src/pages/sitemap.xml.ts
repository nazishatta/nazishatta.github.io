import { labPublished, labUrl, publications, urlFor } from '../data/visualLab';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';

export async function GET({ site }: APIContext) {
	const paths = ['/'];
	if (labPublished) paths.push(labUrl, ...publications.map(urlFor));
	for (const collection of ['insights', 'tutorials'] as const) {
		const entries = await getCollection(collection, ({ data }) => data.published);
		paths.push(`/${collection}/`, ...entries.map(({ id }) => `/${collection}/${encodeURIComponent(id)}/`));
	}

	const urls = paths.map(path => `<url><loc>${new URL(path, site).href}</loc></url>`);
	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>`,
		{ headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
	);
}
