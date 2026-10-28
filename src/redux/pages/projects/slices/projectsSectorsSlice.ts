import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchProjectsSectors } from '../thunks/projectsSectorsThunk';

export interface ProjectsSectorsState {
  data: PageSectionItem | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: ProjectsSectorsState = {
  data: null,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const projectsSectorsSlice = createSlice({
  name: 'projectsSectors',
  initialState,
  reducers: {
    clearSectorsError(state) {
      state.error = null;
    },
    setSectorsData(state, action: PayloadAction<PageSectionItem | null>) {
      state.data = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProjectsSectors.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProjectsSectors.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchProjectsSectors.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch projects sectors section';
      });
  },
});

export const { clearSectorsError, setSectorsData } = projectsSectorsSlice.actions;
export default projectsSectorsSlice.reducer;
