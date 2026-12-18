const safeImage = value => typeof value === 'string' && (/^\/(?!\/)[^\s]*$/.test(value) || /^https?:\/\/[^\s]+$/i.test(value));

export function youtubeVideoId(value) {
  if (typeof value !== 'string') throw new Error('Vajadzīga YouTube video saite.');
  let id = value.trim();
  if (!/^[\w-]{11}$/.test(id)) {
    let url;
    try { url = new URL(id); } catch { throw new Error('Nederīga YouTube video saite.'); }
    if (!['https:', 'http:'].includes(url.protocol)) throw new Error('Nederīga YouTube video saite.');
    if (url.hostname === 'youtu.be') id = url.pathname.slice(1);
    else if (['youtube.com', 'www.youtube.com', 'm.youtube.com', 'www.youtube-nocookie.com'].includes(url.hostname)) {
      id = url.searchParams.get('v') || url.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]+)/)?.[1] || '';
    } else throw new Error('Saitei jāved uz YouTube.');
  }
  if (!/^[\w-]{11}$/.test(id)) throw new Error('Nederīgs YouTube video identifikators.');
  return id;
}

/** Keep episode numbers, anchors and video URLs consistent across both languages. */
export function mediaEpisodes(files, collection, language, playlist) {
  if (!['podcast', 'video-series'].includes(collection) || !['lv', 'en'].includes(language)) throw new Error('Nezināma mediju sadaļa vai valoda.');
  if (!/^[\w-]+$/.test(playlist)) throw new Error('Nederīgs YouTube atskaņošanas saraksts.');
  const numbers = new Set();
  return Object.entries(files).flatMap(([file, document]) => {
    const entry = document[language];
    if (!entry || !entry.title?.trim() || entry.status === 'draft') return [];
    if (entry.status !== 'published') throw new Error(`${file}: nederīgs epizodes statuss.`);
    const number = Number(entry.number);
    if (!Number.isInteger(number) || number < 1 || numbers.has(number)) throw new Error(`${file}: epizodes numuram jābūt unikālam pozitīvam veselam skaitlim.`);
    const other = document[language === 'lv' ? 'en' : 'lv'];
    const video = youtubeVideoId(entry.video);
    if (other?.title && (Number(other.number) !== number || youtubeVideoId(other.video) !== video)) throw new Error(`${file}: abās valodās jābūt vienam numuram un video.`);
    if (!safeImage(entry.image)) throw new Error(`${file}: vajadzīgs attēls ar derīgu saiti.`);
    numbers.add(number);
    return [{
      ...entry, number,
      id: `${collection === 'podcast' ? 'epizode' : 'serija'}-${String(number).padStart(2, '0')}`,
      url: `https://www.youtube.com/watch?v=${video}&list=${playlist}&index=${number}`,
    }];
  }).sort((a, b) => b.number - a.number);
}
