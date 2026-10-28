import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { fetchCategories } from '../thunks/productsCategoriesThunk';

export interface ProductsCategoriesState {
  items: any[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialLiveCategories = [
  { id: 1, slug: 'water-systems', name: 'أنظمة المياه', name_ar: 'أنظمة المياه', name_en: 'Water Systems', icon: 'water_drop', sort_order: 1, products_count: 3 },
  { id: 2, slug: 'internal-ventilation', name: 'التهوية الداخلية', name_ar: 'التهوية الداخلية', name_en: 'Internal Ventilation', icon: 'air', sort_order: 2, products_count: 2 },
  { id: 3, slug: 'kitchen-ventilation', name: 'شفاطات المطابخ', name_ar: 'شفاطات المطابخ', name_en: 'Kitchen Ventilation', icon: 'soup_kitchen', sort_order: 3, products_count: 1 },
  { id: 4, slug: 'roof-fans', name: 'مراوح الأسطح الصناعية', name_ar: 'مراوح الأسطح الصناعية', name_en: 'Roof Fans', icon: 'roofing', sort_order: 4, products_count: 1 },
  { id: 5, slug: 'soft-ghj', name: 'Cody Nichols', name_ar: 'Cody Nichols', name_en: 'Software Development', icon: 'category', sort_order: 71, products_count: 1 },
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
