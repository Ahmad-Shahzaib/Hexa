'use client';

import { useEffect, useMemo } from 'react';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { fetchSiteSettings } from '@/redux/pages/settings';

export interface SiteContactData {
  phone: string;
  phoneRaw: string;
  email: string;
  salesEmail: string;
  whatsapp: string;
  whatsappDigits: string;
  addressAr: string;
  addressEn: string;
  workingHoursAr: string;
  workingHoursEn: string;
  supportLabelAr: string;
  supportLabelEn: string;
  isLoaded: boolean;
}

export function useSiteContact(): SiteContactData {
  const dispatch = useAppDispatch();
  const settingsState = useAppSelector((state) => state.settings);
  const settings = settingsState?.settings || {};

  const navData = useAppSelector((state) => state.homeNav?.data);
  const footerData = useAppSelector((state) => state.navigation?.footer);

  useEffect(() => {
    // Only dispatch if settings have never been loaded and are not currently loading
    if (
      settingsState.status === 'idle' &&
      (!settings || Object.keys(settings).length === 0)
    ) {
      dispatch(fetchSiteSettings());
    }
  }, [dispatch, settingsState.status, settings]);

  return useMemo(() => {
    const isLoaded = Boolean(
      settingsState?.status === 'succeeded' ||
      Object.keys(settings).length > 0
    );
    const rawPhone =
      settings.phone ||
      settings.hotline ||
      settings.site_contact_hotline ||
      navData?.action_buttons?.phone_pill?.number ||
      footerData?.contact_info?.phone ||
      '+966 13 800 0000';

    const rawEmail =
      settings.email ||
      settings.site_contact_email ||
      footerData?.contact_info?.email ||
      'info@hex.sa';

    const rawWhatsapp =
      settings.whatsapp ||
      settings.site_contact_whatsapp ||
      (footerData?.contact_info as any)?.whatsapp ||
      rawPhone; // not set in the CMS: use the main phone number

    const rawSalesEmail =
      settings.sales_email ||
      settings.site_contact_sales_email ||
      'info@hex.sa';

    const rawAddressAr =
      settings.address_ar ||
      settings.site_contact_address_ar ||
      footerData?.contact_info?.address_ar ||
      'شارع سلمة بن كحيل، حي الشعلة، الدمام، المملكة العربية السعودية';

    const rawAddressEn =
      settings.address_en ||
      settings.site_contact_address_en ||
      footerData?.contact_info?.address_en ||
      'Salma bin Kuhail St, Al-Shu’lah District, Dammam, Kingdom of Saudi Arabia';

    const rawHoursAr =
      settings.working_hours_ar ||
      settings.site_contact_hours_ar ||
      footerData?.contact_info?.working_hours_ar ||
      'الأحد - الخميس: 8:00 ص - 6:00 م';

    const rawHoursEn =
      settings.working_hours_en ||
      settings.site_contact_hours_en ||
      footerData?.contact_info?.working_hours_en ||
      'Sunday - Thursday: 8:00 AM - 6:00 PM';

    const rawLabelAr =
      settings.site_contact_label_ar ||
      'اتصل بالدعم';

    const rawLabelEn =
      settings.site_contact_label_en ||
      navData?.action_buttons?.phone_pill?.label ||
      'Call Support';

    return {
      phone: String(rawPhone).trim(),
      phoneRaw: String(rawPhone).replace(/\s+/g, ''),
      email: String(rawEmail).trim(),
      salesEmail: String(rawSalesEmail).trim(),
      whatsapp: String(rawWhatsapp).trim(),
      whatsappDigits: String(rawWhatsapp).replace(/\D/g, '') || String(rawPhone).replace(/\D/g, ''),
      addressAr: String(rawAddressAr).trim(),
      addressEn: String(rawAddressEn).trim(),
      workingHoursAr: String(rawHoursAr).trim(),
      workingHoursEn: String(rawHoursEn).trim(),
      supportLabelAr: String(rawLabelAr).trim(),
      supportLabelEn: String(rawLabelEn).trim(),
      isLoaded,
    };
  }, [settings, settingsState?.status, navData, footerData]);
}
