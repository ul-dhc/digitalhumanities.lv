export { default as mediaSettings } from '../../content/settings/media.json';
export const podcastFiles = import.meta.glob('../../content/podcast/*.json', { eager: true, import: 'default' });
export const videoFiles = import.meta.glob('../../content/video-series/*.json', { eager: true, import: 'default' });
