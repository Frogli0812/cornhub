import { useCallback, useEffect, useState } from 'react';

const KEY = 'seeds-of-change-progress';

export interface ProgressState {
  visited: string[];
  mcqCorrect: number;
}

const defaultState: ProgressState = { visited: [], mcqCorrect: 0 };

function read(): ProgressState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultState;
    return { ...defaultState, ...JSON.parse(raw) };
  } catch {
    return defaultState;
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(defaultState);

  useEffect(() => {
    setProgress(read());
  }, []);

  const persist = useCallback((next: ProgressState) => {
    setProgress(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* ignore quota errors */
    }
  }, []);

  const markVisited = useCallback(
    (sectionId: string) => {
      const current = read();
      if (current.visited.includes(sectionId)) return;
      persist({ ...current, visited: [...current.visited, sectionId] });
    },
    [persist],
  );

  const setMcqCorrect = useCallback(
    (n: number) => {
      const current = read();
      persist({ ...current, mcqCorrect: n });
    },
    [persist],
  );

  const resetProgress = useCallback(() => {
    persist(defaultState);
    try {
      localStorage.removeItem(KEY);
    } catch {
      /* ignore */
    }
  }, [persist]);

  return { progress, markVisited, setMcqCorrect, resetProgress };
}
