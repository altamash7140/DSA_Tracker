import { useState, useEffect } from 'react';

/**
 * Works like useState but persists to localStorage.
 */
export function useStorage(key, initialValue) {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {
      // localStorage might be unavailable (private browsing, full, etc.)
    }
  }, [key, state]);

  return [state, setState];
}
