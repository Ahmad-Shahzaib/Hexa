import { combineReducers } from '@reduxjs/toolkit';

// Main Page Reducers
import homeReducer from './pages/home/slices/homeSlice';
import aboutReducer from './pages/about/slices/aboutSlice';
import projectsReducer from './pages/projects/slices/projectsSlice';
import productsReducer from './pages/products/slices/productsSlice';
import distributorReducer from './pages/distributor/slices/distributorSlice';
import cfmCalculatorReducer from './pages/cfmCalculator/slices/cfmCalculatorSlice';
import contactReducer from './pages/contact/slices/contactSlice';
import blogReducer from './pages/blog/slices/blogSlice';
import privacyReducer from './pages/privacy/slices/privacySlice';
import navigationReducer from './pages/navigation/slices/navigationSlice';
import settingsReducer from './pages/settings/slices/settingsSlice';

// Dedicated Home Section Reducers
import homeNavReducer from './pages/home/slices/homeNavSlice';
import heroSectionReducer from './pages/home/slices/heroSectionSlice';
import featuredProductsSectionReducer from './pages/home/slices/featuredProductsSectionSlice';
import pillarsSectionReducer from './pages/home/slices/pillarsSectionSlice';
import waterSystemsSectionReducer from './pages/home/slices/waterSystemsSectionSlice';
import internalVentilationSectionReducer from './pages/home/slices/internalVentilationSectionSlice';
import kitchenHoodsSectionReducer from './pages/home/slices/kitchenHoodsSectionSlice';
import roofFansSectionReducer from './pages/home/slices/roofFansSectionSlice';
import cfmTeaserSectionReducer from './pages/home/slices/cfmTeaserSectionSlice';
import warrantySealSectionReducer from './pages/home/slices/warrantySealSectionSlice';
import consultationSectionReducer from './pages/home/slices/consultationSectionSlice';

// Dedicated About Section Reducers
import {
  aboutHeroReducer,
  aboutMissionReducer,
  aboutValuesReducer,
  aboutPillarsReducer,
  aboutManufacturingReducer,
  aboutCtaReducer,
} from './pages/about';

// Dedicated Projects Section Reducers
import {
  projectsHeroReducer,
  projectsSectorsReducer,
  projectsLandmarksReducer,
  projectsTrustMetricsReducer,
  projectsCtaReducer,
  projectsListReducer,
} from './pages/projects';

// Dedicated Products Section Reducers
import {
  productsHeaderReducer,
  productsCtaReducer,
  productsCategoriesReducer,
  productsListReducer,
  productDetailReducer,
} from './pages/products';

// Dedicated Distributor Section Reducers
import {
  distributorHeroReducer,
  distributorShowcaseReducer,
  distributorBenefitsReducer,
  distributorRoadmapReducer,
  distributorContactReducer,
  distributorFaqReducer,
} from './pages/distributor';

// Dedicated CFM Calculator Section Reducers
import {
  cfmHeroReducer,
  cfmEngineReducer,
  cfmStepsReducer,
  cfmFaqReducer,
  cfmCtaReducer,
} from './pages/cfmCalculator';

// Dedicated Contact Section Reducers
import {
  contactHeroReducer,
  contactFormReducer,
  contactInfoReducer,
} from './pages/contact';

export const rootReducer = combineReducers({
  // Global Pages
  home: homeReducer,
  about: aboutReducer,
  projects: projectsReducer,
  products: productsReducer,
  distributor: distributorReducer,
  cfmCalculator: cfmCalculatorReducer,
  contact: contactReducer,
  blog: blogReducer,
  privacy: privacyReducer,
  navigation: navigationReducer,
  settings: settingsReducer,

  // Home Specific Dedicated Slices
  homeNav: homeNavReducer,
  homeHero: heroSectionReducer,
  homeFeaturedProducts: featuredProductsSectionReducer,
  homePillars: pillarsSectionReducer,
  homeWaterSystems: waterSystemsSectionReducer,
  homeInternalVentilation: internalVentilationSectionReducer,
  homeKitchenHoods: kitchenHoodsSectionReducer,
  homeRoofFans: roofFansSectionReducer,
  homeCfmTeaser: cfmTeaserSectionReducer,
  homeWarrantySeal: warrantySealSectionReducer,
  homeConsultation: consultationSectionReducer,

  // About Specific Dedicated Slices
  aboutHero: aboutHeroReducer,
  aboutMission: aboutMissionReducer,
  aboutValues: aboutValuesReducer,
  aboutPillars: aboutPillarsReducer,
  aboutManufacturing: aboutManufacturingReducer,
  aboutCta: aboutCtaReducer,

  // Projects Specific Dedicated Slices
  projectsHero: projectsHeroReducer,
  projectsSectors: projectsSectorsReducer,
  projectsLandmarks: projectsLandmarksReducer,
  projectsTrustMetrics: projectsTrustMetricsReducer,
  projectsCta: projectsCtaReducer,
  projectsList: projectsListReducer,

  // Products Specific Dedicated Slices
  productsHeader: productsHeaderReducer,
  productsCta: productsCtaReducer,
  productsCategories: productsCategoriesReducer,
  productsList: productsListReducer,
  productDetail: productDetailReducer,

  // Distributor Specific Dedicated Slices
  distributorHero: distributorHeroReducer,
  distributorShowcase: distributorShowcaseReducer,
  distributorBenefits: distributorBenefitsReducer,
  distributorRoadmap: distributorRoadmapReducer,
  distributorContact: distributorContactReducer,
  distributorFaq: distributorFaqReducer,

  // CFM Calculator Specific Dedicated Slices
  cfmHero: cfmHeroReducer,
  cfmEngine: cfmEngineReducer,
  cfmSteps: cfmStepsReducer,
  cfmFaq: cfmFaqReducer,
  cfmCta: cfmCtaReducer,

  // Contact Specific Dedicated Slices
  contactHero: contactHeroReducer,
  contactForm: contactFormReducer,
  contactInfo: contactInfoReducer,
});

export type RootReducerState = ReturnType<typeof rootReducer>;
export default rootReducer;
