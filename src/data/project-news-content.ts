import { cmsRecords, combineRecords } from '../utils/cms-content.mjs';
import { getProject } from './projects-content';
const files = import.meta.glob('../../content/project-news/*.json', { eager: true, import: 'default' });
export const projectNews = combineRecords([], cmsRecords(files, 'project-news')).sort((a, b) =>
  (b.event_date || b.published_at).localeCompare(a.event_date || a.published_at) || a.sort_order - b.sort_order,
);
for (const record of projectNews) {
  if (!getProject(record.language, record.project_id)?.detail_enabled) throw new Error(`Ziņai ${record.record_id} nav publicētas projekta lapas.`);
}
