'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useAppDispatch, useAppStore } from '@/redux/hooks';
import { useLanguage } from '@/context/LanguageContext';
import { PageSectionItem, resolveMediaUrl } from '@/lib/api';
import { setSiteSettings } from '@/redux/pages/settings';
import { setHeaderData, setFooterData } from '@/redux/pages/navigation';
import {
  setHomeSections,
  setHomeNavData,
  setHeroData,
  setFeaturedProductsData,
  setPillarsData,
  setWaterSystemsData,
  setInternalVentilationData,
  setKitchenHoodsData,
  setRoofFansData,
  setCfmTeaserData,
  setWarrantySealData,
  setConsultationData,
} from '@/redux/pages/home';
import {
  setAboutSections,
  setHeroData as setAboutHeroData,
  setMissionData,
  setValuesData,
  setPillarsData as setAboutPillarsData,
  setManufacturingData,
  setCtaData as setAboutCtaData,
} from '@/redux/pages/about';
import {
  setProjectsSections,
  setHeroData as setProjectsHeroData,
  setSectorsData,
  setLandmarksData,
  setTrustMetricsData,
  setCtaData as setProjectsCtaData,
} from '@/redux/pages/projects';
import {
  setProductsSections,
  setHeaderData as setProductsHeaderData,
  setCtaData as setProductsCtaData,
} from '@/redux/pages/products';
import {
  setDistributorSections,
  setDistributorHeroData,
  setDistributorShowcaseData,
  setDistributorBenefitsData,
  setDistributorRoadmapData,
  setDistributorContactData,
  setDistributorFaqData,
} from '@/redux/pages/distributor';
import {
  setCfmSections,
  setCfmHeroData,
  setCfmEngineData,
  setCfmStepsData,
  setCfmFaqData,
  setCfmCtaData,
} from '@/redux/pages/cfmCalculator';
import {
  setContactSections,
  setContactHeroData,
  setContactFormData,
  setContactInfoData,
} from '@/redux/pages/contact';
import { setBlogSections } from '@/redux/pages/blog';
import { setPrivacySections } from '@/redux/pages/privacy';

const SECTION_SETTERS: Record<string, (data: PageSectionItem | null) => any> = {
  home_hero: setHeroData,
  home_featured_products: setFeaturedProductsData,
  home_engineering_pillars: setPillarsData,
  home_water_systems: setWaterSystemsData,
  home_internal_ventilation: setInternalVentilationData,
  home_kitchen_hoods: setKitchenHoodsData,
  home_roof_fans: setRoofFansData,
  home_cfm_calculator_teaser: setCfmTeaserData,
  home_warranty_seal: setWarrantySealData,
  home_consultation_form: setConsultationData,
  about_hero: setAboutHeroData,
  about_mission: setMissionData,
  about_values: setValuesData,
  about_pillars: setAboutPillarsData,
  about_manufacturing: setManufacturingData,
  about_cta: setAboutCtaData,
  projects_hero: setProjectsHeroData,
  projects_sectors: setSectorsData,
  projects_landmarks: setLandmarksData,
  projects_trust_metrics: setTrustMetricsData,
  projects_cta: setProjectsCtaData,
  catalogue_header: setProductsHeaderData,
  catalogue_cta: setProductsCtaData,
  distributor_hero: setDistributorHeroData,
  distributor_showcase: setDistributorShowcaseData,
  distributor_benefits: setDistributorBenefitsData,
  distributor_roadmap: setDistributorRoadmapData,
  distributor_contact: setDistributorContactData,
  distributor_faq: setDistributorFaqData,
  cfm_hero: setCfmHeroData,
  cfm_engine: setCfmEngineData,
  cfm_steps: setCfmStepsData,
  cfm_faq: setCfmFaqData,
  cfm_cta: setCfmCtaData,
  contact_hero: setContactHeroData,
  contact_form: setContactFormData,
  contact_info_cards: setContactInfoData,
};

function normalizeSectionMedia(sec: any): PageSectionItem {
  if (!sec || typeof sec !== 'object') return sec;
  const copy: any = { ...sec };
  if (copy.media_url) {
    copy.media_url = resolveMediaUrl(copy.media_url);
  }
  return copy as PageSectionItem;
}

export default function CmsPreviewBridge() {
  const dispatch = useAppDispatch();
  const store = useAppStore();
  const pathname = usePathname();
  const { isArabic, setLanguage } = useLanguage();
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [draftApplied, setDraftApplied] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const inPreview = params.get('cms_preview') === '1' || window.self !== window.top;
    setIsPreviewMode(inPreview);

    if (!inPreview) return;

    const applySectionIsolation = (targetKey: string | null) => {
      if (typeof document === 'undefined') return;
      const existingStyle = document.getElementById('hex-cms-preview-isolation-style');

      if (!targetKey) {
        document.body.classList.remove('hex-preview-isolated');
        delete document.body.dataset.isolatedSection;
        if (existingStyle) existingStyle.remove();
        return;
      }

      document.body.classList.add('hex-preview-isolated');
      document.body.dataset.isolatedSection = targetKey;

      const css = `
        body.hex-preview-isolated [data-cms-section]:not([data-cms-section="${targetKey}"]) {
          display: none !important;
        }
        ${targetKey !== 'global_navbar' ? 'body.hex-preview-isolated header { display: none !important; }' : ''}
        ${targetKey !== 'global_footer' ? 'body.hex-preview-isolated footer { display: none !important; }' : ''}
        body.hex-preview-isolated #main-content {
          padding-top: 0 !important;
          min-height: auto !important;
        }
        body.hex-preview-isolated #hero-top {
          padding-top: 0 !important;
        }
        body.hex-preview-isolated .fixed.bottom-6.end-6 {
          display: none !important;
        }
        body.hex-preview-isolated [data-cms-section="${targetKey}"] {
          display: block !important;
          width: 100% !important;
        }
      `;

      if (existingStyle) {
        existingStyle.textContent = css;
      } else {
        const styleEl = document.createElement('style');
        styleEl.id = 'hex-cms-preview-isolation-style';
        styleEl.textContent = css;
        document.head.appendChild(styleEl);
      }

      setTimeout(() => {
        const targetEl = document.querySelector(`[data-cms-section="${targetKey}"]`);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 100);
    };
    // Bring the section being edited into view ONCE (not on every keystroke).
    const FOCUS_ALIASES: Record<string, string> = {
      home_consultation_form: 'home_consultation',
    };
    const focusSection = (key: string | null | undefined) => {
      if (!key) return;
      const w = window as any;
      if (w.__hexFocusedKey === key) return;
      w.__hexFocusedKey = key;

      const find = (): Element | null => {
        const k = FOCUS_ALIASES[key] || key;
        return (
          document.querySelector(`[data-cms-section="${k}"]`) ||
          document.querySelector(`[data-cms-sections~="${k}"]`) ||
          (k !== key ? document.querySelector(`[data-cms-section="${key}"]`) : null)
        );
      };

      const align = () => {
        const el = find();
        if (!el) return false;
        const top = el.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({ top: Math.max(0, top), behavior: 'auto' });
        return true;
      };

      // The page keeps growing for a moment (fonts, images, language switch), so keep the section
      // aligned until everything has settled - and stop immediately if the editor scrolls by hand.
      let userScrolled = false;
      const stop = () => { userScrolled = true; };
      window.addEventListener('wheel', stop, { once: true, passive: true });
      window.addEventListener('touchstart', stop, { once: true, passive: true });
      window.addEventListener('keydown', stop, { once: true });

      let ticks = 0;
      const timer = window.setInterval(() => {
        ticks += 1;
        if (userScrolled || ticks > 16) {
          window.clearInterval(timer);
          return;
        }
        align();
      }, 350);
      align();
    };

    const initialFocus = params.get('focus_section');
    if (initialFocus) {
      focusSection(initialFocus);
    }

    const initialIsolate = params.get('isolate_section');
    if (initialIsolate) {
      applySectionIsolation(initialIsolate);
    }

    const notifyReady = () => {
      try {
        window.parent?.postMessage({ type: 'HEX_PREVIEW_READY', pathname }, '*');
      } catch {
        // ignore cross-origin notification failure
      }
    };

    const handleMessage = (event: MessageEvent) => {
      const msg = event?.data;
      if (!msg || msg.type !== 'HEX_CMS_PREVIEW_DRAFT') return;

      if (msg.lang === 'ar' || msg.lang === 'en') {
        setLanguage(msg.lang);
      }

      if (msg.focus_section) {
        focusSection(msg.focus_section);
      }
      if (typeof msg.isolate_section !== 'undefined') {
        applySectionIsolation(msg.isolate_section);
      } else if (msg.source_key && params.get('isolate_section')) {
        applySectionIsolation(msg.source_key);
      }

      const payload = msg.payload;
      if (!payload || typeof payload !== 'object') return;

      (window as any).__hexCmsPreviewDraftActive = true;
      setDraftApplied(true);

      const state = store.getState();

      // 1. Apply sections map + dedicated section slices
      if (payload.sections && typeof payload.sections === 'object') {
        const homeUpdates: Record<string, PageSectionItem> = {};
        const aboutUpdates: Record<string, PageSectionItem> = {};
        const projectsUpdates: Record<string, PageSectionItem> = {};
        const productsUpdates: Record<string, PageSectionItem> = {};
        const distributorUpdates: Record<string, PageSectionItem> = {};
        const cfmUpdates: Record<string, PageSectionItem> = {};
        const contactUpdates: Record<string, PageSectionItem> = {};
        const blogUpdates: Record<string, PageSectionItem> = {};
        const privacyUpdates: Record<string, PageSectionItem> = {};

        for (const [key, rawSec] of Object.entries(payload.sections)) {
          const sec = normalizeSectionMedia(rawSec);
          const dedicatedSetter = SECTION_SETTERS[key];
          if (dedicatedSetter) {
            dispatch(dedicatedSetter(sec));
          }

          const targetPage = String(sec.page || '');
          if (targetPage === 'home' || key.startsWith('home_')) {
            homeUpdates[key] = sec;
          } else if (targetPage === 'about' || key.startsWith('about_')) {
            aboutUpdates[key] = sec;
          } else if (targetPage === 'projects' || key.startsWith('projects_')) {
            projectsUpdates[key] = sec;
          } else if (targetPage === 'catalogue' || targetPage === 'products' || key.startsWith('catalogue_')) {
            productsUpdates[key] = sec;
          } else if (targetPage === 'distributor' || key.startsWith('distributor_')) {
            distributorUpdates[key] = sec;
          } else if (targetPage === 'cfm_calculator' || key.startsWith('cfm_')) {
            cfmUpdates[key] = sec;
          } else if (targetPage === 'contact' || key.startsWith('contact_')) {
            contactUpdates[key] = sec;
          } else if (targetPage === 'blog' || key.startsWith('blog_')) {
            blogUpdates[key] = sec;
          } else if (targetPage === 'privacy' || key.startsWith('privacy_')) {
            privacyUpdates[key] = sec;
          }
        }

        if (Object.keys(homeUpdates).length > 0) {
          dispatch(setHomeSections({ ...(state.home?.sections || {}), ...homeUpdates }));
        }
        if (Object.keys(aboutUpdates).length > 0) {
          dispatch(setAboutSections({ ...(state.about?.sections || {}), ...aboutUpdates }));
        }
        if (Object.keys(projectsUpdates).length > 0) {
          dispatch(setProjectsSections({ ...(state.projects?.sections || {}), ...projectsUpdates }));
        }
        if (Object.keys(productsUpdates).length > 0) {
          dispatch(setProductsSections({ ...(state.products?.sections || {}), ...productsUpdates }));
        }
        if (Object.keys(distributorUpdates).length > 0) {
          dispatch(setDistributorSections({ ...(state.distributor?.sections || {}), ...distributorUpdates }));
        }
        if (Object.keys(cfmUpdates).length > 0) {
          dispatch(setCfmSections({ ...(state.cfmCalculator?.sections || {}), ...cfmUpdates }));
        }
        if (Object.keys(contactUpdates).length > 0) {
          dispatch(setContactSections({ ...(state.contact?.sections || {}), ...contactUpdates }));
        }
        if (Object.keys(blogUpdates).length > 0) {
          dispatch(setBlogSections({ ...(state.blog?.sections || {}), ...blogUpdates }));
        }
        if (Object.keys(privacyUpdates).length > 0) {
          dispatch(setPrivacySections({ ...(state.privacy?.sections || {}), ...privacyUpdates }));
        }
      }

      // 2. Apply Navbar Header draft
      if (payload.nav_header) {
        const hdr = { ...payload.nav_header };
        if (hdr.brand?.logo_dark) hdr.brand.logo_dark = resolveMediaUrl(hdr.brand.logo_dark);
        if (hdr.brand?.logo_light) hdr.brand.logo_light = resolveMediaUrl(hdr.brand.logo_light);
        dispatch(setHomeNavData(hdr));
        dispatch(setHeaderData(hdr));
      }

      // 3. Apply Footer draft
      if (payload.nav_footer) {
        dispatch(setFooterData(payload.nav_footer));
      }

      // 4. Apply Global Contact Settings draft
      if (payload.settings && typeof payload.settings === 'object') {
        dispatch(setSiteSettings({ ...(state.settings?.settings || {}), ...payload.settings }));
      }

      // 5. Notify Article / Product draft listeners
      if (payload.article) {
        const art = {
          ...payload.article,
          image: payload.article.image ? resolveMediaUrl(payload.article.image) : '/assets/about-engineering.webp',
        };
        window.dispatchEvent(new CustomEvent('hex-cms-preview-article', { detail: art }));
      }

      if (payload.product) {
        window.dispatchEvent(new CustomEvent('hex-cms-preview-product', { detail: payload.product }));
      }
    };

    window.addEventListener('message', handleMessage);
    notifyReady();
    const timer = setTimeout(notifyReady, 300);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('message', handleMessage);
    };
  }, [dispatch, pathname, setLanguage, store]);

  if (!isPreviewMode || !draftApplied) return null;

  return (
    <div className="print:hidden fixed bottom-4 start-4 z-[9999] inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-amber-500 text-slate-950 text-xs font-bold shadow-lg border border-amber-300 pointer-events-none">
      <span className="w-2 h-2 rounded-full bg-slate-950 animate-pulse" />
      <span>{isArabic ? 'معاينة حية لمسودة غير محفوظة' : 'Live Unsaved Draft Preview'}</span>
    </div>
  );
}
