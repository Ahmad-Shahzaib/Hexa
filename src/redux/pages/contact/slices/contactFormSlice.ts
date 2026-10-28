import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchContactFormConfig } from '../thunks/contactFormThunk';

export interface ContactFormState {
  data: PageSectionItem | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: ContactFormState = {
  data: null,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const contactFormSlice = createSlice({
  name: 'contactForm',
  initialState,
  reducers: {
    clearContactFormError(state) {
      state.error = null;
    },
    setContactFormData(state, action: PayloadAction<PageSectionItem | null>) {
      state.data = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchContactFormConfig.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchContactFormConfig.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchContactFormConfig.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch contact form configuration';
      });
  },
});

export const { clearContactFormError, setContactFormData } = contactFormSlice.actions;
export default contactFormSlice.reducer;
