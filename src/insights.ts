import type { CollectionEntry } from 'astro:content';

export function visibleInsight({ data }: CollectionEntry<'insights'>) {
  return data.published;
}
