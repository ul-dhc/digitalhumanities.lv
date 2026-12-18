export function announcementDates(page, language) {
  const dates = [page.start_date, page.end_date].map(value => {
    const date = new Date(`${value}T12:00:00Z`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) throw new Error('BSSDH paziņojumā norādīts nederīgs datums.');
    return date;
  });
  const [start, end] = dates;
  if (end < start) throw new Error('BSSDH beigu datums nevar būt pirms sākuma datuma.');
  if (page.registration_url && !/^https?:\/\/[^\s]+$/i.test(page.registration_url)) throw new Error('BSSDH: nederīga pieteikšanās saite.');
  const lv = language === 'lv';
  const month = new Intl.DateTimeFormat(lv ? 'lv-LV' : 'en-GB', { month: 'long', timeZone: 'UTC' }).format(end);
  const endLabel = lv ? `${end.getUTCDate()}. ${month}, ${end.getUTCFullYear()}` : `${end.getUTCDate()} ${month} ${end.getUTCFullYear()}`;
  const sameMonth = start.getUTCMonth() === end.getUTCMonth() && start.getUTCFullYear() === end.getUTCFullYear();
  const startLabel = sameMonth ? `${start.getUTCDate()}${lv ? '.' : ''}` : new Intl.DateTimeFormat(lv ? 'lv-LV' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(start);
  return { year: start.getUTCFullYear(), startLabel, endLabel };
}
