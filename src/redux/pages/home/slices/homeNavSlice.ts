import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { NavigationHeaderData } from '@/lib/api';
import { fetchHomeNav } from '../thunks/homeNavThunk';

export interface HomeNavState {
  data: NavigationHeaderData | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  lastUpdated: number | null;
}

const initialLiveHomeNav: NavigationHeaderData = {
  brand: {
    logo_dark: '/assets/hex-logo.png',
    logo_light: '/assets/hex-logo.png',
    tagline_ar: 'صناعي سعودي',
    tagline_en: 'INDUSTRIAL KSA',
  },
  menu_items: [
    { key: 'nav_home', title_ar: 'الرئيسية', title_en: 'Home', url: '/' },
    { key: 'nav_about', title_ar: 'حول HEX', title_en: 'About US', url: '/about' },
    { key: 'nav_projects', title_ar: 'المشاريع', title_en: 'Projects', url: '/projects' },
    { key: 'nav_products', title_ar: 'المنتجات', title_en: 'Products', url: '/products', badge_ar: 'معتمد', badge_en: 'Certified' },
    { key: 'nav_distributor', title_ar: 'كن موزعاً', title_en: 'Become a Distributor', url: '/distributor' },
    { key: 'nav_cfm', title_ar: 'حاسبة CFM', title_en: 'CFM Calculator', url: '/cfm-calculator' },
    { key: 'nav_contact', title_ar: 'اتصل بنا', title_en: 'Contact Us', url: '/contact' },
  ],
  action_buttons: {
    phone_pill: { number: '+966 13 800 0000', label: 'Call Support', icon: 'call' },
    quote_pill: { title_ar: 'طلب تسعيرة', title_en: 'Request a Quote', url: '/contact' },
    theme_toggle: { enabled: true, default: 'auto' },
    language_switch: { locales: ['ar', 'en'], default: 'ar' },
  },
};

const initialState: HomeNavState = {
  data: initialLiveHomeNav,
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
