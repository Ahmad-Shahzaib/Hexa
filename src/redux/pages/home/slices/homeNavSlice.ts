import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { NavigationHeaderData } from '@/lib/api';
import { fetchHomeNav } from '../thunks/homeNavThunk';

export interface HomeNavState {
  data: NavigationHeaderData | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialState: HomeNavState = {
  data: null,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const homeNavSlice = createSlice({
  name: 'homeNav',
  initialState,
  reducers: {
    clearHomeNavError(state) {
      state.error = null;
    },
    setHomeNavData(state, action: PayloadAction<NavigationHeaderData | null>) {
      state.data = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchHomeNav.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchHomeNav.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
        state.lastUpdated = Date.now();
      })
      .addCase(fetchHomeNav.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch home navigation';
      });
  },
});

export const { clearHomeNavError, setHomeNavData } = homeNavSlice.actions;
export default homeNavSlice.reducer;
