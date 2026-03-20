import AsyncStorage from '@react-native-async-storage/async-storage';
import type { TravelEntry } from '../types';
import { STORAGE_KEYS } from '../constants';

export async function getEntries(): Promise<TravelEntry[]> {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.TRAVEL_ENTRIES);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading entries:', error);
    return [];
  }
}

export async function saveEntries(entries: TravelEntry[]): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.TRAVEL_ENTRIES, JSON.stringify(entries));
  } catch (error) {
    console.error('Error saving entries:', error);
    throw error;
  }
}
