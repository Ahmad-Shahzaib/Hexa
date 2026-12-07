'use client';

import { useEffect, useState } from 'react';

/** The products a visitor picked to compare side by side (kept in this browser). */
export interface CompareItem {
  slug: string;
  name: string;
  nameAr?: string;
}

export const COMPARE_LIMIT = 4;

const KEY = 'hex-compare';
const EVENT = 'hex-compare';

export function readCompare(): CompareItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const list = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(list) ? list.filter((i) => i && i.slug).slice(0, COMPARE_LIMIT) : [];
  } catch {
    return [];
  }
}

function write(list: CompareItem[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    // private browsing: the list just does not persist
  }
  window.dispatchEvent(new Event(EVENT));
}

/** Adds or removes a product. Returns false when the list is already full. */
export function toggleCompare(item: CompareItem): boolean {
  const list = readCompare();
  if (list.some((i) => i.slug === item.slug)) {
    write(list.filter((i) => i.slug !== item.slug));
    return true;
  }
  if (list.length >= COMPARE_LIMIT) return false;
  write([...list, item]);
  return true;
}

export function clearCompare() {
  write([]);
}

export function useCompareList(): CompareItem[] {
  const [items, setItems] = useState<CompareItem[]>([]);

  useEffect(() => {
    const sync = () => setItems(readCompare());
    sync();
    window.addEventListener(EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  return items;
}
