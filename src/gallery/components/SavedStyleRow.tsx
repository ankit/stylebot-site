import { type ComponentChildren } from 'preact';

import Favicon from './Favicon';

import './SavedStyleRow.css';

type Props = {
  site: string;
  name: ComponentChildren;
  meta: ComponentChildren;
  // What to do with it, on the right.
  children: ComponentChildren;
};

/**
 * A style saved in Stylebot: its site's icon, its name, a line about it, and
 * what to do with it.
 */
export default function SavedStyleRow({ site, name, meta, children }: Props) {
  return (
    <li class="saved-style-row">
      <Favicon site={site} size={24} />

      <div class="saved-style-main">
        <div class="saved-style-name">{name}</div>

        <div class="saved-style-meta">{meta}</div>
      </div>

      <div class="saved-style-actions">{children}</div>
    </li>
  );
}
