const languages = ['lv', 'en'];
const origin = 'https://digitalhumanities.lv';

const text = value => String(value ?? '').trim().replaceAll('\u2014', '\u2013');

function date(value, label, required = false) {
  const result = text(value);
  const parsed = new Date(`${result}T12:00:00Z`);
  if ((!result && required) || (result && (!/^\d{4}-\d{2}-\d{2}$/.test(result) || Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== result))) {
    throw new Error(`${label}: vajadzīgs derīgs datums YYYY-MM-DD.`);
  }
  return result;
}

function url(value, label, image = false) {
  const result = text(value);
  if (result && !/^https?:\/\/[^\s]+$/i.test(result) && !(image && /^\/(?!\/)[^\s]*$/.test(result))) {
    throw new Error(`${label}: nederīga saite.`);
  }
  return result;
}

/** Convert Sveltia single_file translations into the site's existing records. */
export function cmsRecords(files, collection) {
  if (!['news', 'seminars', 'project-news'].includes(collection)) throw new Error('Nezināma CMS sadaļa.');
  return Object.entries(files).flatMap(([file, document]) => {
    const id = file.split('/').pop().replace(/\.json$/, '');
    if (!/^[a-z0-9][a-z0-9-]*$/.test(id)) throw new Error(`${file}: nederīgs ieraksta identifikators.`);
    return languages.flatMap(language => {
      const entry = document[language];
      if (!entry || !text(entry.title)) return [];
      const label = `${file} (${language})`;
      const contentType = collection === 'seminars' ? 'seminar' : (entry.content_type || 'news');
      if (!['news', 'event', 'seminar'].includes(contentType) || (collection === 'news' && contentType === 'seminar')) throw new Error(`${label}: nederīgs satura veids.`);
      const status = entry.status || 'published';
      if (!['draft', 'published'].includes(status)) throw new Error(`${label}: nederīgs statuss.`);
      const image = url(entry.image_url, label, true);
      if (image && !text(entry.image_alt)) throw new Error(`${label}: attēlam vajadzīgs alternatīvais teksts.`);
      let base = language === 'lv'
        ? (contentType === 'seminar' ? '/lv/seminari/' : '/lv/aktualitates/')
        : (contentType === 'seminar' ? '/en/workshop-series/' : '/en/updates/');
      const slug = entry.slug || id;
      if (!/^[a-z0-9][a-z0-9-]*$/.test(slug)) throw new Error(`${label}: nederīga ieraksta saite.`);
      const projectId = entry.project_id;
      if (collection === 'project-news') {
        if (!/^[a-z0-9][a-z0-9-]*$/.test(projectId || '')) throw new Error(`${label}: jāizvēlas projekts.`);
        base = language === 'lv' ? `/lv/projekti/${projectId}/` : `/en/projects/${projectId}/`;
      }
      const translationId = entry.translation_id || `cms-${collection}-${id}`;
      const record = {
        record_id: entry.record_id || `${translationId}-${language}`, translation_id: translationId,
        language, content_type: contentType, title: text(entry.title), slug,
        published_at: date(entry.published_at, label, true),
        event_date: date(entry.event_date, label, contentType !== 'news'),
        summary: text(entry.summary), body_markdown: text(entry.body_markdown),
        image_url: image, image_alt: text(entry.image_alt),
        external_url: url(entry.external_url, label),
        featured: entry.featured === true, pinned: entry.featured === true, status,
        archive_url: `${origin}${base}#${slug}`,
        share_url: collection === 'project-news' ? `${origin}${base}#${slug}` : `${origin}${base}${slug}/`,
      };
      if (collection === 'project-news') Object.assign(record, { project_id: projectId, sort_order: Number(entry.sort_order ?? 0) });
      if (collection === 'seminars') {
        const eventTime = text(entry.event_time);
        if (eventTime && !/^([01]\d|2[0-3]):[0-5]\d$/.test(eventTime)) throw new Error(`${label}: nederīgs laiks.`);
        Object.assign(record, {
          series_id: 'digitalhumanities-lv', speakers: text(entry.speakers),
          event_time: eventTime, timezone: 'Europe/Riga', location: text(entry.location),
          registration_url: url(entry.registration_url, label),
          recording_url: url(entry.recording_url, label),
        });
      }
      return [record];
    });
  });
}

/** A CMS entry may not silently replace a Sheet entry or an existing public URL. */
export function combineRecords(existing, additions) {
  const ids = new Set(existing.map(record => record.record_id));
  const urls = new Set(existing.map(record => record.share_url).filter(Boolean));
  for (const record of additions) {
    if (ids.has(record.record_id) || urls.has(record.share_url)) throw new Error(`CMS ieraksts dublē esošu ierakstu vai saiti: ${record.share_url}`);
    ids.add(record.record_id);
    urls.add(record.share_url);
  }
  return [...existing, ...additions];
}
