import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { fetchProductBySlug } from '../thunks/productDetailThunk';

export interface ProductDetailState {
  item: any | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: ProductDetailState = {
  item: null,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const productDetailSlice = createSlice({
  name: 'productDetail',
  initialState,
  reducers: {
    clearProductDetail(state) {
      state.item = null;
      state.error = null;
    },
    setProductDetail(state, action: PayloadAction<any | null>) {
      state.item = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProductBySlug.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProductBySlug.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.item = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchProductBySlug.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch product detail';
      });
  },
});

export const { clearProductDetail, setProductDetail } = productDetailSlice.actions;
export default productDetailSlice.reducer;
