import { listStyles } from '@/gallery/lib/api';
import { styleHref } from '@/gallery/lib/paths';
import { siteName } from '@/gallery/lib/siteNames';

import { LINKS } from '@/lib/links';

import { type Locale } from '@/i18n/locales';

export type WelcomeStyle = {
  id: number;
  site: string;
  siteName: string;
  name: string;
  author: string;
  // Its page on the gallery.
  href: string;
  // The path of its screenshot.
  cover: string;
};

// A site with a button.
export type WelcomeSite = { site: string; name: string };

// How many cards show at once, so also the most styles to have for a site.
export const CARD_COUNT = 3;

// The sites with a button, in order.
const SITES = [
  'youtube.com',
  'chatgpt.com',
  'gemini.google.com',
  'claude.ai',
  'x.com',
  'mail.google.com',
  'reddit.com',
  'en.wikipedia.org',
  'github.com',
];

async function fetchStyles() {
  const bySite = await Promise.all(
    SITES.map((site) =>
      listStyles({ site, sort: 'popular', limit: CARD_COUNT }),
    ),
  );

  return bySite
    .flatMap(({ styles }) => styles)
    .sort((a, b) => b.installs - a.installs);
}

let request: ReturnType<typeof fetchStyles> | undefined;

/**
 * What the welcome page shows, fetched from the gallery once when the site is
 * built: the most installed styles for each site above, most installed first,
 * and the sites to offer buttons for.
 */
export async function welcomeGallery(locale: Locale) {
  request ??= fetchStyles();

  const styles: Array<WelcomeStyle> = (await request).map((style) => ({
    id: style.id,
    site: style.site,
    siteName: siteName(style.site),
    name: style.name,
    author: style.author.username,
    href: LINKS.gallery + styleHref(locale, style),
    cover: style.screenshots[0],
  }));

  const sites: Array<WelcomeSite> = SITES.filter((site) =>
    styles.some((style) => style.site === site),
  ).map((site) => ({ site, name: siteName(site) }));

  return { styles, sites };
}
