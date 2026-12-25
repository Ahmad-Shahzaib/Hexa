// Product shape used across the site. Product data itself comes from the CMS API; nothing is stored here.
export type ProductModel = {
  id: string;
  modelCode: string;
  name: string;
  nameAr: string;
  image?: string;
  capacity?: string;
  idealForAr: string;
  idealForEn: string;
  specs?: { label: string; value: string; labelAr: string; valueAr: string }[];
};

export type ProductVideo = {
  id?: string;
  title: string;
  titleAr: string;
  url: string;
  thumbnail?: string;
  duration?: string;
  description?: string;
  descriptionAr?: string;
};

export type DownloadableResource = {
  id?: string;
  title: string;
  titleAr: string;
  fileUrl: string;
  fileType: 'PDF' | 'CAD' | 'ZIP' | 'DOC' | 'XLS';
  fileSize: string;
  category: 'datasheet' | 'certificate' | 'manual' | 'cad';
  badge?: string;
  badgeAr?: string;
};

export type Product = {
  slug: string;
  name: string;
  nameAr: string;
  mainCategory: 'water-systems' | 'indoor-ventilation' | 'specialized-finishing-materials';
  category?: string;
  mainCategoryNameAr: string;
  mainCategoryNameEn: string;
  subcategory: string;
  subcategoryNameAr: string;
  subcategoryNameEn: string;
  tag: string;
  image: string;
  gallery?: string[];
  intro: string;
  introAr: string;
  description?: string;
  descriptionAr?: string;
  features: string[];
  featuresAr: string[];
  verified: boolean;
  warrantyMonths?: number;
  specs?: { label: string; value: string; labelAr: string; valueAr: string }[];
  models?: ProductModel[];
  brochureUrl?: string;
  sourceUrl?: string;
  videoUrl?: string;
  videoTitle?: string;
  videoTitleAr?: string;
  videos?: ProductVideo[];
  downloadableResources?: DownloadableResource[];
};

export type SubCategory = {
  id: string;
  nameAr: string;
  nameEn: string;
  descriptionAr?: string;
  descriptionEn?: string;
  icon: string;
};

export type MainCategory = {
  id: 'water-systems' | 'indoor-ventilation' | 'specialized-finishing-materials';
  nameAr: string;
  nameEn: string;
  taglineAr: string;
  taglineEn: string;
  icon: string;
  subcategories: SubCategory[];
};
