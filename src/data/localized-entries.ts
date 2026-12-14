import type { Locale } from './localized-site';

type Entry = { id: string; data: { slug?: string } };

// English concepts are grouped by discipline and English cases live at the root.
// Translations use a locale directory. Slugs stay identical in every language.
const localeOf = ({ id }: Entry): Locale => {
  const folder = id.split('/')[0];
  return folder === 'fr' || folder === 'es' ? folder : 'en';
};
export const slugOf = (entry: Entry) => entry.data.slug || entry.id.split('/').pop()!;

export function localizedEntries<T extends Entry>(all: T[], locale: Locale) {
  const translations = new Map(
    all.filter(entry => localeOf(entry) === locale).map(entry => [slugOf(entry), entry]),
  );
  return all.filter(entry => localeOf(entry) === 'en').map(source => {
    const slug = slugOf(source);
    const match = translations.get(slug);
    return { slug, entry: match ?? source, translated: Boolean(match) };
  });
}
