import { useCallback, useEffect, useState } from 'react';

// Same key as the first version, so favorites saved before still show.
const KEY = 'festival-likes';

function load(): Set<number> {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return new Set(Array.isArray(parsed) ? parsed.filter((n): n is number => typeof n === 'number') : []);
  } catch {
    return new Set();
  }
}

export function useFavorites() {
  const [favorites, setFavorites] = useState<Set<number>>(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify([...favorites]));
    } catch {
      // Storage can be full or blocked; favorites then last for this visit only.
    }
  }, [favorites]);

  // Keep several open tabs in step.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEY) setFavorites(load());
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const toggle = useCallback((id: number) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  return { favorites, toggle };
}
