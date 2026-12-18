import { localizedEntries, safeContentUrl } from '../utils/structured-content.mjs';
const files = import.meta.glob('../../content/conferences/*.json', { eager: true, import: 'default' });

export function getConferences(language: 'lv' | 'en') {
  const slugs = new Set<string>();
  return localizedEntries(files, language).map(entry => {
    if (entry.status !== 'published' || !entry.title || !['clarin', 'baltic'].includes(entry.appearance)) throw new Error('Pasākumam vajadzīgs nosaukums, publicēšanas statuss un lapas veidne.');
    if (!/^[a-z0-9][a-z0-9-]*$/.test(entry.slug) || slugs.has(entry.slug)) throw new Error('Pasākumu lapu saitēm jābūt unikālām.');
    slugs.add(entry.slug);
    const anchors = new Set<string>();
    for (const section of entry.sections || []) {
      if (!/^[a-z0-9][a-z0-9-]*$/.test(section.anchor) || anchors.has(section.anchor)) throw new Error('Pasākuma sadaļu saitēm jābūt unikālām.');
      anchors.add(section.anchor);
      for (const block of section.blocks || []) {
        if (!['text', 'days', 'buttons', 'video', 'link'].includes(block.type)) throw new Error('Nezināms pasākuma satura bloks.');
      }
    }
    if (entry.listing_url) safeContentUrl(entry.listing_url);
    return entry;
  }).sort((a, b) => Number(a.order ?? 100) - Number(b.order ?? 100));
}
export const conferenceUrl = (language: string, slug: string) => `/${language}/${language === 'lv' ? 'pasakumi' : 'events'}/${slug}/`;
