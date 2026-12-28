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

// A style from an old or hand-edited backup can lack its time.
const modifiedAt = (style: SavedStyle) => Date.parse(style.modifiedTime) || 0;

const byModified = (a: SavedStyle, b: SavedStyle) =>
  modifiedAt(b) - modifiedAt(a);

/**
 * The saved styles never published or installed from the gallery, most
 * recently changed first, with each site's together where its latest is.
 */
export function unpublishedStyles(styles: Array<SavedStyle>) {
  const unpublished = styles
    .filter((style) => style.gallery === null)
    .sort(byModified);
  const sites = new Set(unpublished.map((style) => siteOf(style.url)));

  return [...sites].flatMap((site) =>
    unpublished.filter((style) => siteOf(style.url) === site),
  );
}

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
 * The site a saved style's url is for, such as `x.com` for
 * `https://x.com/home*`.
 */
export function siteOf(url: string) {
  return url.replace(/^[a-z]+:\/\//, '').split('/')[0];
}
