import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { fetchCategories } from '../thunks/productsCategoriesThunk';

export interface ProductsCategoriesState {
  items: any[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

// Starting list (shown before the live list arrives, and if it cannot be loaded):
// the three main categories only. The real list always comes from the CMS.
const initialLiveCategories = [
  { id: 1, slug: 'water-systems', name: 'أنظمة المياه', name_ar: 'أنظمة المياه', name_en: 'Water Systems', icon: 'water_drop', sort_order: 1 },
  { id: 5, slug: 'indoor-ventilation', name: 'أنظمة التهوية الداخلية', name_ar: 'أنظمة التهوية الداخلية', name_en: 'Indoor Ventilation Systems', icon: 'air', sort_order: 2 },
  { id: 6, slug: 'specialized-finishing-materials', name: 'مواد التشطيبات المتخصصة', name_ar: 'مواد التشطيبات المتخصصة', name_en: 'Specialized Finishing Materials', icon: 'format_paint', sort_order: 3 },
];

const initialState: ProductsCategoriesState = {
  items: initialLiveCategories,
  status: 'idle',
  error: null,
  lastUpdated: null,
};

export const productsCategoriesSlice = createSlice({
  name: 'productsCategories',
  initialState,
  reducers: {
    clearCategoriesError(state) {
      state.error = null;
    },
    setCategories(state, action: PayloadAction<any[]>) {
      state.items = action.payload;
      state.status = 'succeeded';
      state.lastUpdated = Date.now();
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload || [];
        state.lastUpdated = Date.now();
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Failed to fetch categories';
      });
  },
});

export const { clearCategoriesError, setCategories } = productsCategoriesSlice.actions;
export default productsCategoriesSlice.reducer;
