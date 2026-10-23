import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PageSectionItem } from '@/lib/api';
import { fetchProjectsHero } from '../thunks/projectsHeroThunk';

export interface ProjectsHeroState {
  data: PageSectionItem | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: ProjectsHeroState = {
  data: null,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const projectsHeroSlice = createSlice({
  name: 'projectsHero',
  initialState,
  reducers: {
    clearHeroError(state) {
      state.error = null;
    },
    setHeroData(state, action: PayloadAction<PageSectionItem | null>) {
      state.data = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProjectsHero.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProjectsHero.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchProjectsHero.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch projects hero section';
      });
  },
});

export const { clearHeroError, setHeroData } = projectsHeroSlice.actions;
export default projectsHeroSlice.reducer;
