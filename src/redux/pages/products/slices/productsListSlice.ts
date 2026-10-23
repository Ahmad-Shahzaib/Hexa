import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { fetchProductsList } from '../thunks/productsListThunk';

export interface ProductsListState {
  items: any[];
  meta: any;
  selectedCategory: string;
  selectedSubCategory: string;
  searchQuery: string;
  currentPage: number;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: ProductsListState = {
  items: [],
  meta: {},
  selectedCategory: 'all',
  selectedSubCategory: 'all',
  searchQuery: '',
  currentPage: 1,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const productsListSlice = createSlice({
  name: 'productsList',
  initialState,
  reducers: {
    setListSelectedCategory(state, action: PayloadAction<string>) {
      state.selectedCategory = action.payload;
      state.selectedSubCategory = 'all';
      state.currentPage = 1;
    },
    setListSelectedSubCategory(state, action: PayloadAction<string>) {
      state.selectedSubCategory = action.payload;
      state.currentPage = 1;
    },
    setListSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
      state.currentPage = 1;
    },
    setListCurrentPage(state, action: PayloadAction<number>) {
      state.currentPage = action.payload;
    },
    clearProductsListError(state) {
      state.error = null;
    },
    setProductsListItems(state, action: PayloadAction<any[]>) {
      state.items = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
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
      });
  },
});

export const {
  setListSelectedCategory,
  setListSelectedSubCategory,
  setListSearchQuery,
  setListCurrentPage,
  clearProductsListError,
  setProductsListItems,
} = productsListSlice.actions;
export default productsListSlice.reducer;
