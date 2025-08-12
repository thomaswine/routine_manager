import AsyncStorage from '@react-native-async-storage/async-storage';
import { Drink } from '../types';

const KEY = 'favorites_v1';

export async function addFavorite(d: Drink) {
  const list = await getFavorites();
  const updated = [d, ...list.filter(x => x.id !== d.id)].slice(0, 20);
  await AsyncStorage.setItem(KEY, JSON.stringify(updated));
}

export async function getFavorites(): Promise<Drink[]> {
  const raw = await AsyncStorage.getItem(KEY);
  if (!raw) return [];
  try { return JSON.parse(raw); } catch { return []; }
}