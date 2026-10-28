import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchContactHero } from '../thunks/contactHeroThunk';

export interface ContactHeroState {
  data: PageSectionItem | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: ContactHeroState = {
  data: null,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const contactHeroSlice = createSlice({
  name: 'contactHero',
  initialState,
  reducers: {
    clearContactHeroError(state) {
      state.error = null;
    },
    setContactHeroData(state, action: PayloadAction<PageSectionItem | null>) {
      state.data = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchContactHero.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchContactHero.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchContactHero.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch contact hero section';
      });
  },
});

export const { clearContactHeroError, setContactHeroData } = contactHeroSlice.actions;
export default contactHeroSlice.reducer;
