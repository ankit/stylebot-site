import { useEffect, useRef, useState } from 'preact/hooks';

const reveal = (scroller: HTMLElement, tab: Element | null) => {
  if (!tab) {
    return;
  }

  const view = scroller.getBoundingClientRect();
  const box = tab.getBoundingClientRect();

  // Not scrollIntoView(), which can also scroll the page.
  scroller.scrollLeft +=
    box.left + box.width / 2 - (view.left + view.width / 2);
};

/**
 * For a bar of tabs that scrolls sideways when they don't fit: keeps the
 * selected one in view as it, or the tabs' size, changes, brings the one
 * focused from the keyboard into view, and tells whether there's more before
 * and after what shows.
 */
export function useTabScroll(selected: string) {
  const ref = useRef<HTMLDivElement>(null);
  const [before, setBefore] = useState(false);
  const [after, setAfter] = useState(false);

  useEffect(() => {
    const scroller = ref.current;

    if (!scroller) {
      return;
    }

    const measure = () => {
      const { scrollLeft, scrollWidth, clientWidth } = scroller;

      setBefore(scrollLeft > 1);
      setAfter(scrollLeft + clientWidth < scrollWidth - 1);
    };

    const revealSelected = () => {
      reveal(scroller, scroller.querySelector('[aria-pressed="true"]'));
      measure();
    };

    // Not on a press, which would move the tab from under the pointer.
    const revealFocused = () =>
      reveal(scroller, scroller.querySelector(':focus-visible'));

    revealSelected();

    const observer = new ResizeObserver(revealSelected);

    observer.observe(scroller);
    [...scroller.children].forEach((child) => observer.observe(child));
    scroller.addEventListener('scroll', measure, { passive: true });
    scroller.addEventListener('focusin', revealFocused);

    return () => {
      observer.disconnect();
      scroller.removeEventListener('scroll', measure);
      scroller.removeEventListener('focusin', revealFocused);
    };
  }, [selected]);

  return { ref, before, after };
}
