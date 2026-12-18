import { localizedEntries, safeContentUrl } from '../utils/structured-content.mjs';
const files = import.meta.glob('../../content/summer-schools/*.json', { eager: true, import: 'default' });

export { default as summerSchoolPage } from '../../content/pages/summer-school.json';

export function getSummerSchools(language: 'lv' | 'en') {
  return localizedEntries(files, language).map(item => {
    if (!/^\d{4}$/.test(item.year) || item.year !== item.id) throw new Error(`BSSDH: nederīgs gads ${item.year}.`);
    if (item.status !== 'published') throw new Error(`BSSDH ${item.year}: nederīgs statuss.`);
    if (item.externalUrl) safeContentUrl(item.externalUrl);
    if (item.image) safeContentUrl(item.image, { image: true });
    return item;
  }).sort((a, b) => b.year.localeCompare(a.year));
}
export const bssdhYears = getSummerSchools('en');
export const getSummerSchool = (language: 'lv' | 'en', year: string) => getSummerSchools(language).find(item => item.year === year);
