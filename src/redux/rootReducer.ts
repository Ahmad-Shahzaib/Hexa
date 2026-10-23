import { combineReducers } from '@reduxjs/toolkit';
import homeReducer from './pages/home/slices/homeSlice';
import aboutReducer from './pages/about/slices/aboutSlice';
import projectsReducer from './pages/projects/slices/projectsSlice';
import productsReducer from './pages/products/slices/productsSlice';
import distributorReducer from './pages/distributor/slices/distributorSlice';
import cfmCalculatorReducer from './pages/cfmCalculator/slices/cfmCalculatorSlice';
import contactReducer from './pages/contact/slices/contactSlice';
import blogReducer from './pages/blog/slices/blogSlice';
import privacyReducer from './pages/privacy/slices/privacySlice';
import navigationReducer from './pages/navigation/slices/navigationSlice';
import settingsReducer from './pages/settings/slices/settingsSlice';

export const rootReducer = combineReducers({
  home: homeReducer,
  about: aboutReducer,
  projects: projectsReducer,
  products: productsReducer,
  distributor: distributorReducer,
  cfmCalculator: cfmCalculatorReducer,
  contact: contactReducer,
  blog: blogReducer,
  privacy: privacyReducer,
  navigation: navigationReducer,
  settings: settingsReducer,
});

export type RootReducerState = ReturnType<typeof rootReducer>;
export default rootReducer;
