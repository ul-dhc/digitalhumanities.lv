import archive from '../../content/settings/summer-school-archive.json';
import legacyContent from './bssdh-legacy.json';
import type { BssdhYear } from './bssdh';

export { default as summerSchoolPage } from '../../content/pages/summer-school.json';

const years = new Set<string>();
for (const item of archive.years) {
  if (!/^\d{4}$/.test(item.year) || years.has(item.year)) throw new Error(`BSSDH: nederīgs vai atkārtots gads ${item.year}.`);
  if (!item.externalUrl && !(item.year in legacyContent)) throw new Error(`BSSDH ${item.year}: nav gada lapas satura. Jaunu gadu vispirms pievienojiet kā atsevišķu gada lapu.`);
  if (item.externalUrl && !/^https?:\/\/[^\s]+$/i.test(item.externalUrl)) throw new Error(`BSSDH ${item.year}: nederīga ārējā saite.`);
  years.add(item.year);
}
export const bssdhYears: readonly BssdhYear[] = archive.years;
