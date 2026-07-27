import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from './localized-site';

type InsightEntry = CollectionEntry<'insights'>;

/** Essays live in per-locale folders: src/content/insights/{en,fr,es}/<slug>.mdx */
const localeOf = (entry: InsightEntry): Locale => {
  const folder = entry.id.split('/')[0];
  return folder === 'fr' || folder === 'es' ? folder : 'en';
};

/** Frontmatter `slug` is the shared identity across locales, so URLs never change. */
export const slugOf = (entry: InsightEntry) => entry.data.slug || entry.id.split('/').pop() || entry.id;

export interface LocalizedInsight {
  entry: InsightEntry;
  slug: string;
  /** False when this locale has no translation yet and the English source is shown instead. */
  translated: boolean;
}

/**
 * The English set is canonical: every essay stays reachable in every locale.
 * A locale that has not been translated yet falls back to the English source
 * rather than 404-ing, and the caller shows a language notice for that case.
 */
export async function localizedInsights(locale: Locale): Promise<LocalizedInsight[]> {
  const all = await getCollection('insights');
  const translations = new Map(
    all.filter((entry) => localeOf(entry) === locale).map((entry) => [slugOf(entry), entry]),
  );

  return all
    .filter((entry) => localeOf(entry) === 'en')
    .map((source) => {
      const slug = slugOf(source);
      const match = translations.get(slug);
      return { entry: match ?? source, slug, translated: Boolean(match) };
    });
}
