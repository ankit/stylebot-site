import { type ComponentChildren } from 'preact';

import WindowDots from './WindowDots';

import './BrowserFrame.css';

type Props = {
  // What the address bar shows, such as a SiteAddress.
  address: ComponentChildren;
  // A link at the end of the bar.
  action?: ComponentChildren;
  children: ComponentChildren;
};

/**
 * A browser window around a picture of a page, or a page to try things on.
 */
export default function BrowserFrame({ address, action, children }: Props) {
  let className = 'browser-frame';

  if (action) {
    className += ' has-action';
  }

  return (
    <div class={className}>
      <div class="browser-frame-bar">
        <WindowDots />

        <span class="browser-frame-address" aria-hidden="true">
          {address}
        </span>

        {action}
      </div>

      {children}
    </div>
  );
}
