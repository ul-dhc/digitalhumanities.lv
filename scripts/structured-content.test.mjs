import test from 'node:test';
import assert from 'node:assert/strict';
import { richHtml, renderProgramme, renderTextSections, renderGallery, projectBlocks, localizedEntries, safeContentUrl } from '../src/utils/structured-content.mjs';

test('rich text preserves content and links while removing executable markup and custom styling', () => {
  const html = richHtml('<p style="color:red" onclick="alert(1)">Text <b>bold</b> <a href="javascript:alert(1)">unsafe</a><a href="https://example.org/a">link</a></p><script>alert(1)</script><iframe src="https://example.org"></iframe>');
  assert.equal(html, '<p>Text <b>bold</b> <a>unsafe</a><a href="https://example.org/a">link</a></p>');
  assert.throws(() => safeContentUrl(' javascript:alert(1)'));
  assert.throws(() => safeContentUrl('//other.example/path'));
});

test('programme tables retain merged cells, day headers, nested tables and session anchors', () => {
  const programme = renderProgramme([{ type: 'table', rows: [
    { day: true, cells: [{ body: 'Monday', colspan: 2 }] },
    { cells: [{ body: '09:00', rowspan: 2 }, { body: '<a href="#speaker">Lecture</a><table><tbody><tr><td>Nested information</td></tr></tbody></table>' }] },
  ] }]);
  assert.match(programme, /class="bssdh-programme-day"/);
  assert.match(programme, /colspan="2"/);
  assert.match(programme, /rowspan="2"/);
  assert.equal(programme.match(/Nested information/g).length, 1);
  assert.match(programme, /href="#speaker"/);
  assert.throws(() => renderProgramme([{ type: 'table', rows: [{ cells: [{ body: 'x', colspan: -1 }] }] }]));
  assert.equal(renderTextSections([{ heading: '<span id="speaker">Title</span>', level: 'h3', body: '<p>Biography</p>' }]), '<h3><span id="speaker">Title</span></h3><p>Biography</p>');
});

test('project blocks retain the existing renderer contract and reject unsafe media and links', () => {
  assert.deepEqual(projectBlocks([{ type: 'section', text: 'About' }, { type: 'paragraph', text: 'Text', links: [{ text: 'Source', url: 'https://example.org' }] }]), [{ tag: 'h2', text: 'About' }, { tag: 'p', text: 'Text', links: [{ text: 'Source', url: 'https://example.org' }] }]);
  assert.throws(() => projectBlocks([{ type: 'image', src: 'javascript:alert(1)' }]));
  assert.throws(() => projectBlocks([{ type: 'unknown' }]));
  assert.match(renderGallery([{ src: '/photo.jpg', alt: 'Photo', href: 'https://example.org/full.jpg' }]), /<a href="https:\/\/example.org\/full.jpg"><img/);
});

test('localised page records preserve stable file identifiers and exclude drafts', () => {
  const files = { 'content/projects/example.json': { lv: { title: 'Projekts', status: 'active' } }, 'content/projects/hidden.json': { lv: { title: 'Draft', status: 'draft' } } };
  assert.deepEqual(localizedEntries(files, 'lv'), [{ title: 'Projekts', status: 'active', id: 'example' }]);
  assert.deepEqual(localizedEntries(files, 'en'), []);
});
