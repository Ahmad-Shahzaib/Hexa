import { useDispatch, useSelector, useStore } from 'react-redux';
import type { AppDispatch, AppStore, RootState } from './store';

/**
 * Use throughout your app instead of plain `useDispatch`, `useSelector`, and `useStore`.
 * Type-safe for Next.js App Router (https://redux.js.org/usage/nextjs).
 */
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
export const useAppStore = useStore.withTypes<AppStore>();
