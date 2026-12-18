import sheetNews from './new-entries.json';
import sheetSeminars from './seminar-entries.json';
import sheetArchive from './archive.json';
import legacyArchive from './legacy-lv-archive.json';
import { cmsRecords, combineRecords } from '../utils/cms-content.mjs';

const newsFiles = import.meta.glob('../../content/news/*.json', { eager: true, import: 'default' });
const seminarFiles = import.meta.glob('../../content/seminars/*.json', { eager: true, import: 'default' });
const cmsNews = cmsRecords(newsFiles, 'news');
const cmsSeminars = cmsRecords(seminarFiles, 'seminars');

// Check the complete archive as well, to preserve its existing public links.
combineRecords([...legacyArchive, ...sheetArchive, ...sheetNews], [...cmsNews, ...cmsSeminars]);

export const newsEntries = combineRecords(sheetNews, [...cmsNews, ...cmsSeminars]);
export const seminarEntries = combineRecords(sheetSeminars, cmsSeminars);
