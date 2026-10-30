import { configureStore } from '@reduxjs/toolkit';
import rootReducer from './rootReducer';

/**
 * Creates a new Redux store per request (SSR-safe according to official Next.js guidelines:
 * https://redux.js.org/usage/nextjs).
 */
export const makeStore = (preloadedState?: any) => {
  return configureStore({
    reducer: rootReducer,
    preloadedState,
    devTools: process.env.NODE_ENV !== 'production',
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: false,
      }),
  });
};

// Infer types from the makeStore factory
export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
