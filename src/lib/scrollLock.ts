let locks = 0;

/** Freezes page scrolling (html.scroll-locked). Returns a function that releases this lock. */
export function lockScroll(): () => void {
  if (typeof document === 'undefined') return () => {};
  locks += 1;
  document.documentElement.classList.add('scroll-locked');
  let released = false;
  return () => {
    if (released) return;
    released = true;
    locks = Math.max(0, locks - 1);
    if (locks === 0) document.documentElement.classList.remove('scroll-locked');
  };
}
