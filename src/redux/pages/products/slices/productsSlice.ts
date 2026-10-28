import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchProductsSections } from '../thunks/productsThunk';
import { fetchCategories } from '../thunks/productsCategoriesThunk';
import { fetchProductsList } from '../thunks/productsListThunk';
import { fetchProductBySlug } from '../thunks/productDetailThunk';

export interface ProductsState {
  sections: Record<string, PageSectionItem>;
  categories: any[];
  items: any[];
  meta: any;
  currentProduct: any | null;
  selectedCategory: string;
  searchQuery: string;
  currentPage: number;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: ProductsState = {
  sections: {},
  categories: [],
  items: [],
  meta: {},
  currentProduct: null,
  selectedCategory: 'All products',
  searchQuery: '',
  currentPage: 1,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSelectedCategory(state, action: PayloadAction<string>) {
      state.selectedCategory = action.payload;
      state.currentPage = 1;
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
      state.currentPage = 1;
    },
    setCurrentPage(state, action: PayloadAction<number>) {
      state.currentPage = action.payload;
    },
    clearCurrentProduct(state) {
      state.currentProduct = null;
    },
    clearProductsError(state) {
      state.error = null;
    },
    setProductsSections(state, action: PayloadAction<Record<string, PageSectionItem>>) {
      state.sections = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Sections
      .addCase(fetchProductsSections.pending, (state) => {
        state.error = null;
      })
      .addCase(fetchProductsSections.fulfilled, (state, action) => {
        state.sections = action.payload;
      })
      .addCase(fetchProductsSections.rejected, (state, action) => {
        state.error = action.payload || 'Failed to fetch products sections';
      })
      // Categories
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
      })
      // Products list
      .addCase(fetchProductsList.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProductsList.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload.data || [];
        state.meta = action.payload.meta || {};
        state.lastUpdated = Date.now();
      })
      .addCase(fetchProductsList.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch products';
      })
      // Single product
      .addCase(fetchProductBySlug.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProductBySlug.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.currentProduct = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchProductBySlug.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch product';
      });
  },
});

export const {
  setSelectedCategory,
  setSearchQuery,
  setCurrentPage,
  clearCurrentProduct,
  clearProductsError,
  setProductsSections,
} = productsSlice.actions;

export default productsSlice.reducer;
