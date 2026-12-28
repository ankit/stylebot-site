import { useLocation, useRoute } from 'preact-iso';

import { type Session } from '@/gallery/lib/api';
import { mineHref } from '@/gallery/lib/paths';

import { type Locale } from '@/i18n/locales';

export type MineTab = 'published' | 'unpublished' | 'installed';

const TABS: Array<MineTab> = ['published', 'unpublished', 'installed'];

/**
 * The Your styles tab in the page's path, /mine/installed, and a setter that
 * goes to another. Plain /mine shows Published when signed in, else Not
 * published, and null until the session is known.
 */
export function useMineTab(
  session: Session | null | undefined,
  locale: Locale,
) {
  const { route } = useLocation();
  const { params } = useRoute();
  let tab: MineTab | null = TABS.find((name) => name === params.tab) ?? null;

  if (!tab && session) {
    tab = 'published';
  }

  if (!tab && session === null) {
    tab = 'unpublished';
  }

  return [tab, (next: MineTab) => route(mineHref(locale, next), true)] as const;
}
