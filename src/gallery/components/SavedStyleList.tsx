import { type ComponentChildren } from 'preact';

import './SavedStyleList.css';

type Props = {
  count: number;
  empty: string;
  children?: ComponentChildren;
};

/**
 * The styles saved in Stylebot that a Your styles tab lists, or what to say
 * when it has none.
 */
export default function SavedStyleList({ count, empty, children }: Props) {
  return (
    <div class="saved-style-list">
      {count === 0 && <p class="saved-style-empty">{empty}</p>}

      {count > 0 && <ul>{children}</ul>}
    </div>
  );
}
