import { type RefObject } from 'preact';
import { useEffect, useState } from 'preact/hooks';

const CHECK_MS = 400;

// Stylebot can change any property; these cover its Basic controls.
const PROPERTIES = [
  'color',
  'background-color',
  'font-family',
  'font-size',
  'font-weight',
  'font-style',
  'line-height',
  'text-decoration-line',
  'text-transform',
  'text-align',
  'padding',
  'margin',
  'border-width',
  'border-radius',
  'box-shadow',
  'opacity',
  'display',
];

const looks = (element: Element) => {
  const style = getComputedStyle(element);

  return PROPERTIES.map((name) => style.getPropertyValue(name)).join('|');
};

/**
 * Whether Stylebot has restyled the element: whether it looks different from
 * its hidden copy in `twinRef`, which follows the site's theme but not CSS
 * for the element. Checked on a timer, as nothing says when that CSS changes.
 */
export function useRestyled(
  ref: RefObject<HTMLElement>,
  twinRef: RefObject<HTMLElement>,
) {
  const [restyled, setRestyled] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      if (!document.hidden && ref.current && twinRef.current) {
        setRestyled(looks(ref.current) !== looks(twinRef.current));
      }
    }, CHECK_MS);

    return () => clearInterval(timer);
  }, [ref, twinRef]);

  return restyled;
}
