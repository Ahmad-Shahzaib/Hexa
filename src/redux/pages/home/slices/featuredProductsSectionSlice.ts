import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import {
  fetchFeaturedProductsSection,
  fetchHomeProductsList,
} from '../thunks/featuredProductsSectionThunk';

export interface FeaturedProductsSectionState {
  data: PageSectionItem | null;
  products: any[];
  activeCategory: string;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: FeaturedProductsSectionState = {
  data: null,
  products: [],
  activeCategory: 'all',
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const featuredProductsSectionSlice = createSlice({
  name: 'featuredProductsSection',
  initialState,
  reducers: {
    setActiveCategory(state, action: PayloadAction<string>) {
      state.activeCategory = action.payload;
    },
    clearFeaturedProductsError(state) {
      state.error = null;
    },
    setFeaturedProductsData(state, action: PayloadAction<PageSectionItem | null>) {
      state.data = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch section data
      .addCase(fetchFeaturedProductsSection.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchFeaturedProductsSection.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchFeaturedProductsSection.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch featured products section';
      })
      // Fetch products list
      .addCase(fetchHomeProductsList.fulfilled, (state, action) => {
        state.products = action.payload;
      });
  },
});

export const {
  setActiveCategory,
  clearFeaturedProductsError,
  setFeaturedProductsData,
} = featuredProductsSectionSlice.actions;

export default featuredProductsSectionSlice.reducer;
