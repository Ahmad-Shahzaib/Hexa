import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchContactInfoCards } from '../thunks/contactInfoThunk';

export interface ContactInfoState {
  data: PageSectionItem | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: ContactInfoState = {
  data: null,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const contactInfoSlice = createSlice({
  name: 'contactInfo',
  initialState,
  reducers: {
    clearContactInfoError(state) {
      state.error = null;
    },
    setContactInfoData(state, action: PayloadAction<PageSectionItem | null>) {
      state.data = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchContactInfoCards.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchContactInfoCards.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchContactInfoCards.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch contact info cards';
      });
  },
});

export const { clearContactInfoError, setContactInfoData } = contactInfoSlice.actions;
export default contactInfoSlice.reducer;
