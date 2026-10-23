import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchProductsHeader } from '../thunks/productsHeaderThunk';

export interface ProductsHeaderState {
  data: PageSectionItem | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: ProductsHeaderState = {
  data: null,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const productsHeaderSlice = createSlice({
  name: 'productsHeader',
  initialState,
  reducers: {
    clearHeaderError(state) {
      state.error = null;
    },
    setHeaderData(state, action: PayloadAction<PageSectionItem | null>) {
      state.data = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProductsHeader.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProductsHeader.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchProductsHeader.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch catalogue header';
      });
  },
});

export const { clearHeaderError, setHeaderData } = productsHeaderSlice.actions;
export default productsHeaderSlice.reducer;
