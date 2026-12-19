import type { CollectionEntry } from 'astro:content';

export const atlasId = 'beyond-accuracy-where-do-neural-networks-fail';
export function visibleInsight({ data }: CollectionEntry<'insights'>) {
  return data.published;
}
