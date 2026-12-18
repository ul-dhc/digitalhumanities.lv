import { localizedEntries, projectBlocks, safeContentUrl } from '../utils/structured-content.mjs';
const files = import.meta.glob('../../content/projects/*.json', { eager: true, import: 'default' });

export function getProjects(language: 'lv' | 'en') {
  return localizedEntries(files, language).map(entry => {
    if (!entry.title || !['active', 'completed'].includes(entry.status)) throw new Error(`Projektam ${entry.id} vajadzīgs nosaukums un statuss.`);
    if (entry.url) safeContentUrl(entry.url);
    if (entry.image) safeContentUrl(entry.image, { image: true });
    return { ...entry, blocks: projectBlocks(entry.blocks) };
  }).sort((a, b) => Number(a.order ?? 100) - Number(b.order ?? 100));
}

export function getProject(language: 'lv' | 'en', id: string) {
  return getProjects(language).find(entry => entry.id === id);
}
