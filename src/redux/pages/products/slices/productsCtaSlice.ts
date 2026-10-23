import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchProductsCta } from '../thunks/productsCtaThunk';

export interface ProductsCtaState {
  data: PageSectionItem | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: ProductsCtaState = {
  data: null,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const productsCtaSlice = createSlice({
  name: 'productsCta',
  initialState,
  reducers: {
    clearCtaError(state) {
      state.error = null;
    },
    setCtaData(state, action: PayloadAction<PageSectionItem | null>) {
      state.data = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProductsCta.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProductsCta.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchProductsCta.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch catalogue CTA';
      });
  },
});

export const { clearCtaError, setCtaData } = productsCtaSlice.actions;
export default productsCtaSlice.reducer;
