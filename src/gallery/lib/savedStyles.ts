import { type SavedStyle } from './bridge';

/**
 * The saved styles never published or installed from the gallery, most
 * recently changed first.
 */
export const unpublishedStyles = (styles: Array<SavedStyle>) =>
  styles
    .filter((style) => style.gallery === null)
    .sort((a, b) => Date.parse(b.modifiedTime) - Date.parse(a.modifiedTime));

/**
 * The saved styles installed from the gallery.
 */
export const installedStyles = (styles: Array<SavedStyle>) =>
  styles.filter((style) => style.gallery?.published === false);

/**
 * The site a saved style's url is for, such as `x.com` for
 * `https://x.com/home*`.
 */
export function siteOf(url: string) {
  return url.replace(/^[a-z]+:\/\//, '').split('/')[0];
}
