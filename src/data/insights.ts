import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from './localized-site';
import { localizedEntries } from './localized-entries';

export type LocalizedInsight = ReturnType<typeof localizedEntries<CollectionEntry<'insights'>>>[number];

export async function localizedInsights(locale: Locale): Promise<LocalizedInsight[]> {
  return localizedEntries(await getCollection('insights'), locale);
}
