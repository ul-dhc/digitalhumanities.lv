import test from 'node:test';
import assert from 'node:assert/strict';
import { mediaEpisodes, youtubeVideoId } from '../src/utils/media-content.mjs';
import { announcementDates } from '../src/utils/summer-school.mjs';

const episode = (number, more = {}) => ({ number, title: 'Epizode', video: 'y6s8k8cXmrw', image: '/assets/podcast/episode-15.png', status: 'published', ...more });
const files = (lv, en = lv) => ({ 'epizode.json': { lv, en } });

test('accepts normal YouTube links and preserves existing video IDs', () => {
  for (const value of ['y6s8k8cXmrw', 'https://youtu.be/y6s8k8cXmrw?si=test', 'https://www.youtube.com/watch?v=y6s8k8cXmrw', 'https://www.youtube.com/live/y6s8k8cXmrw']) assert.equal(youtubeVideoId(value), 'y6s8k8cXmrw');
  assert.throws(() => youtubeVideoId('https://example.org/watch?v=y6s8k8cXmrw'));
  assert.throws(() => youtubeVideoId('javascript:alert(1)'));
});

test('preserves episode anchors, sorts new episodes first and excludes drafts', () => {
  const records = mediaEpisodes({ ...files(episode(15)), 'new.json': { lv: episode(16) }, 'draft.json': { lv: episode(17, { status: 'draft' }) } }, 'podcast', 'lv', 'PLtest');
  assert.deepEqual(records.map(record => record.id), ['epizode-16', 'epizode-15']);
  assert.equal(records[0].url, 'https://www.youtube.com/watch?v=y6s8k8cXmrw&list=PLtest&index=16');
  assert.equal(mediaEpisodes(files(episode(1)), 'video-series', 'en', 'PLtest')[0].id, 'serija-01');
});

test('rejects duplicate numbers, mismatched translations and unsafe image paths', () => {
  assert.throws(() => mediaEpisodes({ ...files(episode(1)), 'other.json': { lv: episode(1) } }, 'podcast', 'lv', 'PLtest'), /unikālam/);
  assert.throws(() => mediaEpisodes(files(episode(1), episode(2)), 'podcast', 'lv', 'PLtest'), /abās valodās/);
  assert.throws(() => mediaEpisodes(files(episode(1, { image: 'javascript:alert(1)' })), 'podcast', 'lv', 'PLtest'), /attēls/);
});

test('formats summer-school dates in both languages and rejects invalid periods and links', () => {
  const page = { start_date: '2027-07-26', end_date: '2027-07-30', registration_url: '' };
  assert.deepEqual(announcementDates(page, 'lv'), { year: 2027, startLabel: '26.', endLabel: '30. jūlijs, 2027' });
  assert.deepEqual(announcementDates(page, 'en'), { year: 2027, startLabel: '26', endLabel: '30 July 2027' });
  assert.throws(() => announcementDates({ ...page, end_date: '2027-02-30' }, 'lv'), /nederīgs datums/);
  assert.throws(() => announcementDates({ ...page, end_date: '2027-07-20' }, 'lv'), /pirms/);
  assert.throws(() => announcementDates({ ...page, registration_url: 'javascript:alert(1)' }, 'lv'), /saite/);
});
