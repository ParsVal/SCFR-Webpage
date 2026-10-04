'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { concertConfig, validConfig, type ConcertConfig } from '@/config/concert';
const KEY = 'scfr-concert-preview-v1';
const Context = createContext<{ concert: ConcertConfig; save: (config: ConcertConfig) => boolean }>(
  { concert: concertConfig, save: () => false },
);
export function ConcertProvider({ children }: { children: React.ReactNode }) {
  const [concert, setConcert] = useState(concertConfig);
  useEffect(() => {
    function load() {
      try {
        const stored = localStorage.getItem(KEY);
        if (stored) {
          const parsed: unknown = JSON.parse(stored);
          if (validConfig(parsed)) setConcert(parsed);
        }
      } catch {
        /* Defaults remain usable when browser storage is unavailable. */
      }
    }
    load();
  }, []);
  function save(config: ConcertConfig) {
    if (!validConfig(config)) return false;
    try {
      localStorage.setItem(KEY, JSON.stringify(config));
      setConcert(config);
      return true;
    } catch {
      return false;
    }
  }
  return <Context.Provider value={{ concert, save }}>{children}</Context.Provider>;
}
export const useConcert = () => useContext(Context);
