import { type StyleWithCss } from './api';
import { type SavedStyle } from './bridge';

/**
 * A saved style installed from the gallery.
 */
export type InstalledStyle = SavedStyle & {
  gallery: NonNullable<SavedStyle['gallery']>;
};

/**
 * An installed style's latest version on the gallery, or `removed` once the
 * gallery no longer has it.
 */
export type LatestStyle = StyleWithCss | 'removed';

/**
 * Where an installed style stands: a newer version to update to, with or
 * without edits it would lose, up to date, removed from the gallery, or not
 * known yet.
 */
export type InstalledState =
  'edited-update' | 'update' | 'current' | 'removed' | 'checking';

const RANKS: Record<InstalledState, number> = {
  'edited-update': 0,
  update: 1,
  checking: 2,
  current: 2,
  removed: 3,
};

const byModified = (a: SavedStyle, b: SavedStyle) =>
  Date.parse(b.modifiedTime) - Date.parse(a.modifiedTime);

/**
 * The saved styles never published or installed from the gallery, most
 * recently changed first.
 */
export const unpublishedStyles = (styles: Array<SavedStyle>) =>
  styles.filter((style) => style.gallery === null).sort(byModified);

/**
 * The saved styles installed from the gallery, most recently changed first.
 */
export const installedStyles = (styles: Array<SavedStyle>) =>
  styles
    .filter(
      (style): style is InstalledStyle => style.gallery?.published === false,
    )
    .sort(byModified);

export function installedState(
  style: InstalledStyle,
  latest: LatestStyle | undefined,
): InstalledState {
  if (latest === 'removed') {
    return 'removed';
  }

  if (!latest) {
    return 'checking';
  }

  if (latest.version <= style.gallery.version) {
    return 'current';
  }

  if (style.gallery.edited) {
    return 'edited-update';
  }

  return 'update';
}

/**
 * Installed styles with updates first, those that would lose edits before
 * the rest, and those removed from the gallery last.
 */
export const sortInstalled = (
  styles: Array<InstalledStyle>,
  latest: Record<string, LatestStyle>,
) =>
  [...styles].sort(
    (a, b) =>
      RANKS[installedState(a, latest[a.gallery.styleId])] -
      RANKS[installedState(b, latest[b.gallery.styleId])],
  );

/**
 * Saved styles by the site they're for, keeping their order: each site where
 * its first style was, and its styles in their order.
 */
export function groupBySite(styles: Array<SavedStyle>) {
  const groups = new Map<string, Array<SavedStyle>>();

  styles.forEach((style) => {
    const site = siteOf(style.url);

    groups.set(site, [...(groups.get(site) ?? []), style]);
  });

  return [...groups].map(([site, siteStyles]) => ({
    site,
    styles: siteStyles,
  }));
}

/**
 * The site a saved style's url is for, such as `x.com` for
 * `https://x.com/home*`.
 */
export function siteOf(url: string) {
  return url.replace(/^[a-z]+:\/\//, '').split('/')[0];
}
