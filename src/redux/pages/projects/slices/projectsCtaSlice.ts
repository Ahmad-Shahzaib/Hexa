import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchProjectsCta } from '../thunks/projectsCtaThunk';

export interface ProjectsCtaState {
  data: PageSectionItem | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: ProjectsCtaState = {
  data: null,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const projectsCtaSlice = createSlice({
  name: 'projectsCta',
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
      .addCase(fetchProjectsCta.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProjectsCta.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchProjectsCta.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch projects CTA section';
      });
  },
});

export const { clearCtaError, setCtaData } = projectsCtaSlice.actions;
export default projectsCtaSlice.reducer;
