import test from 'node:test';
import assert from 'node:assert/strict';
import { cmsRecords, combineRecords } from '../src/utils/cms-content.mjs';

const entry = overrides => ({ title: 'Ziņa', published_at: '2026-12-18', summary: 'Ievads', body_markdown: 'Teksts', ...overrides });
const files = (lv, en) => ({ 'content/news/test.json': { lv, ...(en ? { en } : {}) } });

test('links translations and generates stable public routes independently of Sheets', () => {
  const records = cmsRecords(files(entry(), entry({ title: 'News' })), 'news');
  assert.equal(records.length, 2);
  assert.equal(records[0].translation_id, records[1].translation_id);
  assert.equal(records[0].share_url, 'https://digitalhumanities.lv/lv/aktualitates/test/');
  assert.equal(records[1].archive_url, 'https://digitalhumanities.lv/en/updates/#test');
  assert.equal(records[0].record_id, 'cms-news-test-lv');
  assert.deepEqual(combineRecords([{ record_id: 'sheet-entry' }], records).slice(1), records);
});

test('supports one language and keeps explicit drafts out of published filters', () => {
  const records = cmsRecords(files(entry({ status: 'draft' }), { title: '' }), 'news');
  assert.equal(records.length, 1);
  assert.equal(records.filter(record => record.status === 'published').length, 0);
});

test('validates seminar dates, local time, image descriptions and unsafe links', () => {
  assert.throws(() => cmsRecords(files(entry()), 'seminars'), /datums/);
  assert.throws(() => cmsRecords(files(entry({ published_at: '2026-02-30' })), 'news'), /datums/);
  assert.throws(() => cmsRecords(files(entry({ image_url: '/media/a.jpg' })), 'news'), /alternatīvais/);
  assert.throws(() => cmsRecords(files(entry({ external_url: 'javascript:alert(1)' })), 'news'), /saite/);
  assert.throws(() => cmsRecords(files(entry({ event_date: '2027-01-20', event_time: '25:00' })), 'seminars'), /laiks/);
  const [seminar] = cmsRecords(files(entry({ event_date: '2027-01-20', event_time: '14:00', registration_url: 'https://example.org/register' })), 'seminars');
  assert.equal(seminar.timezone, 'Europe/Riga');
  assert.equal(seminar.content_type, 'seminar');
  assert.equal(seminar.share_url, 'https://digitalhumanities.lv/lv/seminari/test/');
});

test('refuses CMS content that would replace an existing record or public link', () => {
  const records = cmsRecords(files(entry()), 'news');
  assert.throws(() => combineRecords([{ record_id: 'other', share_url: records[0].share_url }], records), /dublē/);
  assert.throws(() => combineRecords(records, records), /dublē/);
});

test('project news preserve migrated IDs and translated public anchors and route new project entries', () => {
  const records = cmsRecords(files(entry({ project_id: 'digilate', record_id: 'existing-lv', translation_id: 'existing', slug: 'veca-saite' }), entry({ project_id: 'digilate', record_id: 'existing-en', translation_id: 'existing', slug: 'existing-link' })), 'project-news');
  assert.equal(records[0].record_id, 'existing-lv');
  assert.equal(records[0].share_url, 'https://digitalhumanities.lv/lv/projekti/digilate/#veca-saite');
  assert.equal(records[1].share_url, 'https://digitalhumanities.lv/en/projects/digilate/#existing-link');
  const [newRecord] = cmsRecords(files(entry({ project_id: 'new-project' })), 'project-news');
  assert.equal(newRecord.project_id, 'new-project');
  assert.equal(newRecord.share_url, 'https://digitalhumanities.lv/lv/projekti/new-project/#test');
});
