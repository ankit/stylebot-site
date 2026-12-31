import { listStyles, type Style } from '@/gallery/lib/api';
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

// Styles the welcome page never shows, by id: their screenshots seem to show
// private details.
const LEFT_OUT = new Set([33, 66, 85, 88]);

// The styles the homepage picks from, by id: good-looking ones whose
// screenshots show nothing private. New ones are added by hand.
const HOME_STYLES = new Set([
  1, 3, 6, 9, 10, 14, 15, 17, 22, 24, 28, 31, 42, 58, 74, 97, 102, 106, 107,
  113, 114, 115,
]);

const PAGE_SIZE = 50;

async function fetchStyles() {
  const bySite = await Promise.all(
    SITES.map((site) =>
      listStyles({ site, sort: 'popular', limit: CARD_COUNT }),
    ),
  );

  return bySite
    .flatMap(({ styles }) => styles)
    .filter(({ id }) => !LEFT_OUT.has(id))
    .sort((a, b) => b.installs - a.installs);
}

async function fetchHomeStyles() {
  const all: Array<Style> = [];
  let offset: number | null = 0;

  while (offset !== null) {
    const page: Awaited<ReturnType<typeof listStyles>> = await listStyles({
      sort: 'popular',
      limit: PAGE_SIZE,
      offset,
    });

    all.push(...page.styles);
    offset = page.nextOffset;
  }

  return all.filter(({ id }) => HOME_STYLES.has(id));
}

let request: ReturnType<typeof fetchStyles> | undefined;
let homeRequest: ReturnType<typeof fetchHomeStyles> | undefined;

const toWelcomeStyle = (locale: Locale, style: Style): WelcomeStyle => ({
  id: style.id,
  site: style.site,
  siteName: siteName(style.site),
  name: style.name,
  author: style.author.username,
  href: LINKS.gallery + styleHref(locale, style),
  cover: style.screenshots[0],
});

/**
 * What the welcome page shows, fetched from the gallery once when the site is
 * built: the most installed styles for each site above, most installed first,
 * and the sites to offer buttons for.
 */
export async function welcomeGallery(locale: Locale) {
  request ??= fetchStyles();

  const styles = (await request).map((style) => toWelcomeStyle(locale, style));

  const sites: Array<WelcomeSite> = SITES.filter((site) =>
    styles.some((style) => style.site === site),
  ).map((site) => ({ site, name: siteName(site) }));

  return { styles, sites };
}

/**
 * The styles the homepage picks from, as they are when the site is built, most
 * installed first.
 */
export async function homeGallery(locale: Locale) {
  homeRequest ??= fetchHomeStyles();

  return (await homeRequest).map((style) => toWelcomeStyle(locale, style));
}
