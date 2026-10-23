import { createAsyncThunk } from '@reduxjs/toolkit';
import { getProjects } from '@/lib/api';

/**
 * Thunk to fetch projects list, optionally filtered by sector.
 */
export const fetchProjectsList = createAsyncThunk<
  any,
  string | undefined,
  { rejectValue: string }
>('projectsList/fetch', async (sector, { rejectWithValue }) => {
  try {
    const data = await getProjects(sector);
    return data;
  } catch (error: any) {
    return rejectWithValue(error?.message || 'Failed to fetch projects list');
  }
});
