import * as React from "react";

const MOBILE_BREAKPOINT = 768;
const MOBILE_QUERY = `(max-width: ${MOBILE_BREAKPOINT - 1}px)`;

// One shared MediaQueryList, read through `matches`. Reading
// window.innerWidth instead forces a synchronous layout whenever the DOM has
// just changed, and useSyncExternalStore calls getSnapshot on every render
// and commit of every component using this hook.
let query: MediaQueryList | null = null;
const mobileQuery = () => {
  query ??= window.matchMedia(MOBILE_QUERY);
  return query;
};

const getSnapshot = () => mobileQuery().matches;

const getServerSnapshot = () => false;

const subscribe = (onChange: () => void) => {
  const mql = mobileQuery();
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
};

export function useIsMobile() {
  return React.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
