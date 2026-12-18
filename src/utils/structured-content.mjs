import { parseFragment, serialize } from 'parse5';

export const escapeHtml = value => String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

export function safeContentUrl(value, { image = false } = {}) {
  if (!value) return '';
  if (typeof value !== 'string' || /[\u0000-\u001f]/.test(value.trim()) || /^(?:javascript|data|vbscript):/i.test(value.trim()) || value.trim().startsWith('//')) throw new Error('Nederīga satura saite.');
  const url = value.trim();
  if (/^[a-z][a-z\d+.-]*:/i.test(url) && !(image ? /^https?:/i : /^(https?:|mailto:|tel:)/i).test(url)) throw new Error(`Neatļauts saites veids: ${url}`);
  return url;
}

const allowedTags = new Set('p br b strong i em u s a img h1 h2 h3 h4 h5 h6 ul ol li table tbody thead tfoot tr td th div span figure figcaption blockquote hr small sup sub'.split(' '));
const discardedTags = new Set(['script', 'style', 'iframe', 'object', 'embed', 'form', 'input', 'button', 'svg']);
const attributes = new Set(['id', 'class', 'href', 'src', 'alt', 'title', 'target', 'rel', 'width', 'height', 'colspan', 'rowspan', 'loading']);

/** Rich text keeps semantic formatting, while the site owns fonts, colours and layout. */
export function richHtml(value = '') {
  const root = parseFragment(String(value));
  const clean = node => {
    node.childNodes = (node.childNodes || []).flatMap(child => {
      if (discardedTags.has(child.tagName)) return [];
      if (child.nodeName === '#text') return [child];
      if (!child.tagName) return [];
      clean(child);
      if (!allowedTags.has(child.tagName)) return child.childNodes;
      child.attrs = (child.attrs || []).filter(attr => {
        if (!attributes.has(attr.name)) return false;
        if (['href', 'src'].includes(attr.name)) {
          try { safeContentUrl(attr.value, { image: attr.name === 'src' }); } catch { return false; }
        }
        return true;
      });
      return [child];
    });
  };
  clean(root);
  return serialize(root);
}

export function renderTextSections(sections = []) {
  return sections.map(section => {
    const level = ['h1', 'h2', 'h3', 'h4'].includes(section.level) ? section.level : 'h2';
    return `${section.heading ? `<${level}>${richHtml(section.heading)}</${level}>` : ''}${richHtml(section.body)}`;
  }).join('');
}

export function renderProgramme(blocks = []) {
  return blocks.map(block => {
    if (block.type === 'text') return richHtml(block.body);
    if (block.type !== 'table') throw new Error('Nezināms programmas bloks.');
    return `<table><tbody>${block.rows.map(row => `<tr${row.day ? ' class="bssdh-programme-day"' : ''}>${row.cells.map(cell => {
      const tag = cell.header ? 'th' : 'td';
      const span = key => {
        const n = Number(cell[key] || 1);
        if (!Number.isInteger(n) || n < 1 || n > 100) throw new Error('Nederīgs programmas tabulas šūnas apvienojums.');
        return n > 1 ? ` ${key}="${n}"` : '';
      };
      return `<${tag}${span('colspan')}${span('rowspan')}>${richHtml(cell.body)}</${tag}>`;
    }).join('')}</tr>`).join('')}</tbody></table>`;
  }).join('');
}

export function renderGallery(images = []) {
  if (!images.length) return '';
  return `<div class="legacy-gallery">${images.map(image => {
    const img = `<img src="${escapeHtml(safeContentUrl(image.src, { image: true }))}" alt="${escapeHtml(image.alt)}">`;
    return `<figure>${image.href ? `<a href="${escapeHtml(safeContentUrl(image.href))}">${img}</a>` : img}</figure>`;
  }).join('')}</div>`;
}

const projectTags = { paragraph: 'p', title: 'h1', section: 'h2', subheading: 'h3', list_item: 'li', image: 'img' };
export function projectBlocks(blocks = []) {
  return blocks.map(({ type, ...block }) => {
    if (!(type in projectTags)) throw new Error(`Nezināms projekta satura bloks: ${type}`);
    if (block.src) safeContentUrl(block.src, { image: true });
    for (const link of block.links || []) safeContentUrl(link.url);
    return { tag: projectTags[type], ...block };
  });
}

export function localizedEntries(files, language) {
  const entries = [];
  for (const [file, document] of Object.entries(files)) {
    const id = file.split('/').pop().replace(/\.json$/, '');
    if (!/^[a-z0-9][a-z0-9-]*$/.test(id)) throw new Error(`Nederīgs satura identifikators: ${file}`);
    const entry = document[language];
    if (!entry || entry.status === 'draft') continue;
    entries.push({ ...entry, id });
  }
  return entries;
}
