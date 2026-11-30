import { type Session } from '@/gallery/lib/api';

import { useQueryParam } from './useQueryParam';

export type MineTab = 'published' | 'unpublished' | 'installed';

const TABS: Array<MineTab> = ['published', 'unpublished', 'installed'];

/**
 * The Your styles tab in the page's address, ?tab=installed, and a setter
 * that updates it. Without one it's Published when signed in, else Not
 * published, and null until the session is known.
 */
export function useMineTab(session: Session | null | undefined) {
  const [param, setParam] = useQueryParam('tab');
  let tab: MineTab | null = TABS.find((name) => name === param) ?? null;

  if (!tab && session) {
    tab = 'published';
  }

  if (!tab && session === null) {
    tab = 'unpublished';
  }

  return [tab, (next: MineTab) => setParam(next)] as const;
}
