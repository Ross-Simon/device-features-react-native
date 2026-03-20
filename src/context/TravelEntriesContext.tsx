import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { TravelEntry } from '../types';
import { getEntries, saveEntries } from '../services/storageService';

interface TravelEntriesContextType {
  entries: TravelEntry[];
  loading: boolean;
  loadEntries: () => Promise<void>;
  addEntry: (entry: Omit<TravelEntry, 'id' | 'createdAt'>) => Promise<void>;
  removeEntry: (id: string) => Promise<void>;
}

const TravelEntriesContext = createContext<TravelEntriesContextType | undefined>(undefined);

export function TravelEntriesProvider({ children }: { children: React.ReactNode }) {
  const [entries, setEntries] = useState<TravelEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const loadEntries = useCallback(async () => {
    setLoading(true);
    const data = await getEntries();
    setEntries(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadEntries();
  }, [loadEntries]);

  const addEntry = useCallback(async (entry: Omit<TravelEntry, 'id' | 'createdAt'>) => {
    const newEntry: TravelEntry = {
      ...entry,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    const updated = [newEntry, ...entries];
    await saveEntries(updated);
    setEntries(updated);
  }, [entries]);

  const removeEntry = useCallback(async (id: string) => {
    const updated = entries.filter((e) => e.id !== id);
    await saveEntries(updated);
    setEntries(updated);
  }, [entries]);

  return (
    <TravelEntriesContext.Provider value={{ entries, loading, loadEntries, addEntry, removeEntry }}>
      {children}
    </TravelEntriesContext.Provider>
  );
}

export function useTravelEntries() {
  const context = useContext(TravelEntriesContext);
  if (context === undefined) {
    throw new Error('useTravelEntries must be used within a TravelEntriesProvider');
  }
  return context;
}
