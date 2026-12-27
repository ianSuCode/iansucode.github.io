import { useCallback, useEffect, useState } from 'react';
import { API_URL, type Festival, type RawFestival, toFestival } from './festival';

type State =
  | { kind: 'loading' }
  | { kind: 'error'; message: string }
  | { kind: 'ready'; festivals: Festival[] };

export function useFestivals() {
  const [state, setState] = useState<State>({ kind: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState({ kind: 'loading' });
    fetch(API_URL, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<RawFestival[]>;
      })
      .then((raw) => {
        if (!Array.isArray(raw)) throw new Error('Unexpected response');
        const seen = new Set<number>();
        const festivals = raw.map(toFestival).filter((f) => !seen.has(f.id) && seen.add(f.id));
        setState({ kind: 'ready', festivals });
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        setState({ kind: 'error', message: err instanceof Error ? err.message : String(err) });
      });
    return () => controller.abort();
  }, [attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  return { state, retry };
}
