'use client';

import { useEffect, useState } from 'react';

/** The products a visitor has collected for one quote request (kept in this browser). */
export interface QuoteBasketItem {
  slug: string;
  name: string;
  nameAr?: string;
  model?: string;
  image?: string;
  quantity: number;
}

const KEY = 'hex-quote-basket';
const EVENT = 'hex-quote-basket';
const MAX_ITEMS = 50;

const same = (a: QuoteBasketItem, b: Pick<QuoteBasketItem, 'slug' | 'model'>) => a.slug === b.slug && (a.model || '') === (b.model || '');

export function readBasket(): QuoteBasketItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const list = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(list) ? list.filter((i) => i && i.slug && i.quantity > 0) : [];
  } catch {
    return [];
  }
}

function write(list: QuoteBasketItem[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list.slice(0, MAX_ITEMS)));
  } catch {
    // private browsing: the basket just does not persist
  }
  window.dispatchEvent(new Event(EVENT));
}

export function addToBasket(item: Omit<QuoteBasketItem, 'quantity'>) {
  const list = readBasket();
  const found = list.find((i) => same(i, item));
  if (found) found.quantity += 1;
  else list.push({ ...item, quantity: 1 });
  write(list);
}

export function setQuantity(item: QuoteBasketItem, quantity: number) {
  write(readBasket().map((i) => (same(i, item) ? { ...i, quantity: Math.min(100000, Math.max(1, Math.floor(quantity) || 1)) } : i)));
}

export function removeFromBasket(item: QuoteBasketItem) {
  write(readBasket().filter((i) => !same(i, item)));
}

export function clearBasket() {
  write([]);
}

export function useQuoteBasket(): QuoteBasketItem[] {
  const [items, setItems] = useState<QuoteBasketItem[]>([]);

  useEffect(() => {
    const sync = () => setItems(readBasket());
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
