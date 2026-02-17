import { useState, useEffect } from 'react';

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    if (media.matches !== matches) {
      setMatches(media.matches);
    }
    const listener = () => setMatches(media.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, [matches, query]);

  return matches;
}

export function useResponsiveColumns() {
  const columns = useMediaQuery('(min-width: 1024px)')
    ? 4
    : useMediaQuery('(min-width: 768px)')
    ? 3
    : 2;

  return columns;
}
