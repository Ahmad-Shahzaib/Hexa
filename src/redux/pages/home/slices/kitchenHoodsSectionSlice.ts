import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchKitchenHoodsSection } from '../thunks/kitchenHoodsSectionThunk';

export interface KitchenHoodsSectionState {
  data: PageSectionItem | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: KitchenHoodsSectionState = {
  data: null,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const kitchenHoodsSectionSlice = createSlice({
  name: 'kitchenHoodsSection',
  initialState,
  reducers: {
    clearKitchenHoodsError(state) {
      state.error = null;
    },
    setKitchenHoodsData(state, action: PayloadAction<PageSectionItem | null>) {
      state.data = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchKitchenHoodsSection.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchKitchenHoodsSection.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchKitchenHoodsSection.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch kitchen hoods section';
      });
  },
});

export const { clearKitchenHoodsError, setKitchenHoodsData } =
  kitchenHoodsSectionSlice.actions;

export default kitchenHoodsSectionSlice.reducer;
