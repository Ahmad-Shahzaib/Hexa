'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { NavigationHeaderData, resolveMediaUrl } from '@/lib/api';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { fetchHomeNav } from '@/redux/pages/home/thunks/homeNavThunk';
import { fetchCategories } from '@/redux/pages/products';
import { useSiteContact } from '@/hooks/useSiteContact';
import { useCustomerAuth } from '@/context/CustomerAuthContext';
import SiteSearchModal from '@/components/SiteSearchModal';
import { useAfterPageLoad } from '@/hooks/useAfterPageLoad';

export default function Header() {
  const pathname = usePathname();
  const { setLanguage, isArabic } = useLanguage();
  const dispatch = useAppDispatch();
  const navData = useAppSelector((state) => state.homeNav.data);
  const apiCategories = useAppSelector((state) => state.productsCategories?.items || []);
  const { customer, isAuthenticated, logout } = useCustomerAuth();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const mobileNavRef = useRef<HTMLElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);

  // Close mobile drawer when clicking or tapping outside of it
  useEffect(() => {
    if (!mobileOpen) return;

    const handleOutsideInteraction = (event: MouseEvent | TouchEvent | PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;

      // Do nothing if interaction happened inside the mobile navigation menu
      if (mobileNavRef.current && mobileNavRef.current.contains(target)) {
        return;
      }

      // Do nothing if interaction happened on the hamburger button (let its own toggle handler run)
      if (hamburgerRef.current && hamburgerRef.current.contains(target)) {
        return;
      }

      setMobileOpen(false);
    };

    // Use pointerdown (covers mouse and touch) and touchstart for instant response on mobile
    document.addEventListener('pointerdown', handleOutsideInteraction);
    document.addEventListener('touchstart', handleOutsideInteraction, { passive: true });
    document.addEventListener('mousedown', handleOutsideInteraction);

    return () => {
      document.removeEventListener('pointerdown', handleOutsideInteraction);
      document.removeEventListener('touchstart', handleOutsideInteraction);
      document.removeEventListener('mousedown', handleOutsideInteraction);
    };
  }, [mobileOpen]);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  // Navigation is already server-rendered; refresh it after the page has loaded.
  useAfterPageLoad(() => {
    dispatch(fetchHomeNav());
  });

  // Automatically close mobile menu on route changes
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Prevent background scroll when mobile drawer is open & handle Escape key
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setMobileOpen(false);
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileOpen]);

  useEffect(() => {
    try {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const manual = localStorage.getItem('hex-theme-preference');
      const isDarkActive =
        manual === 'dark'
          ? true
          : manual === 'light'
          ? false
          : mediaQuery.matches;

      setIsDark(isDarkActive);
      if (isDarkActive) {
        document.documentElement.classList.add('dark');
        document.documentElement.classList.remove('light');
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        document.documentElement.classList.add('light');
        document.documentElement.setAttribute('data-theme', 'light');
      }

      // Automatically sync if the user switches their laptop/system theme
      const handleSystemThemeChange = (e: MediaQueryListEvent) => {
        const userManual = localStorage.getItem('hex-theme-preference');
        if (!userManual) {
          setIsDark(e.matches);
          if (e.matches) {
            document.documentElement.classList.add('dark');
            document.documentElement.classList.remove('light');
            document.documentElement.setAttribute('data-theme', 'dark');
          } else {
            document.documentElement.classList.remove('dark');
            document.documentElement.classList.add('light');
            document.documentElement.setAttribute('data-theme', 'light');
          }
        }
      };

      mediaQuery.addEventListener('change', handleSystemThemeChange);
      return () => mediaQuery.removeEventListener('change', handleSystemThemeChange);
    } catch {
      // ignore
    }
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    if (nextDark) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
      document.documentElement.setAttribute('data-theme', 'dark');
      try { localStorage.setItem('hex-theme-preference', 'dark'); } catch {}
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
      document.documentElement.setAttribute('data-theme', 'light');
      try { localStorage.setItem('hex-theme-preference', 'light'); } catch {}
    }
  };

  interface NavLinkItem {
    key: string;
    ar: string;
    en: string;
    href: string;
    badge?: { ar: string; en: string };
  }

  const defaultLinks: NavLinkItem[] = [
    { key: 'nav_home', ar: 'الرئيسية', en: 'Home', href: '/' },
    { key: 'nav_about', ar: 'حول HEX', en: 'About', href: '/about' },
    { key: 'nav_projects', ar: 'المشاريع', en: 'Projects', href: '/projects' },
    { key: 'nav_products', ar: 'المنتجات', en: 'Products', href: '/products' },
    { key: 'nav_blog', ar: 'النشرة الهندسية', en: 'Engineering Bulletin', href: '/blog' },
    { key: 'nav_distributor', ar: 'كن موزعاً', en: 'Become a Distributor', href: '/distributor' },
    { key: 'nav_cfm', ar: 'حاسبة CFM', en: 'CFM Calculator', href: '/cfm-calculator' },
    { key: 'nav_contact', ar: 'اتصل بنا', en: 'Contact Us', href: '/contact' },
  ];

  const navLinks: NavLinkItem[] = navData?.menu_items && navData.menu_items.length > 0
    ? navData.menu_items.map((item, idx) => {
        const titleEn = item.title_en || '';
        const titleAr = item.title_ar || '';
        let url = item.url || '/';
        let badge = item.badge_ar || item.badge_en ? { ar: item.badge_ar || '', en: item.badge_en || '' } : undefined;

        if (item.url === '/products') {
          badge = undefined; // Products itself is styled as the badge
        }

        if (item.url === '/become-a-distributor' || item.url === '/distributor' || titleEn.toLowerCase().includes('distributor') || titleAr.includes('موزع')) {
          url = '/distributor';
        }

        return {
          key: item.key || `nav_${idx}_${url}`,
          ar: titleAr,
          en: titleEn,
          href: url,
          badge,
        };
      })
    : defaultLinks;

  const contact = useSiteContact();
  const phoneNumber = contact.phone || navData?.action_buttons?.phone_pill?.number || '+966 13 800 0000';
  const quoteTitle = isArabic
    ? (navData?.action_buttons?.quote_pill?.title_ar || 'طلب تسعيرة')
    : (navData?.action_buttons?.quote_pill?.title_en || 'Request a Quote');
  const quoteUrl = navData?.action_buttons?.quote_pill?.url || '/contact';
  const rawLogo = (isDark ? navData?.brand?.logo_dark : navData?.brand?.logo_light) || '/assets/hex-logo.png';
  const brandLogo = resolveMediaUrl(rawLogo) || '/assets/hex-logo.png';

  useEffect(() => {
    setLogoError(false);
  }, [brandLogo]);

  // 100% Dynamic CMS Categories in Navbar (No static data fallback)
  const categoriesList = (apiCategories || []).map((c: any) => ({
    id: c.slug || String(c.id),
    nameAr: c.name_ar || c.name || '',
    nameEn: c.name_en || c.name || '',
    icon: c.icon && !c.icon.includes(' ') && c.icon.length < 25 ? c.icon : 'category',
    count: c.products_count !== undefined ? c.products_count : null,
  }));

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  const getNavIcon = (href: string) => {
    switch (href) {
      case '/':
        return 'home';
      case '/about':
        return 'corporate_fare';
      case '/projects':
        return 'apartment';
      case '/products':
        return 'inventory_2';
      case '/blog':
        return 'article';
      case '/distributor':
        return 'handshake';
      case '/cfm-calculator':
        return 'calculate';
      case '/contact':
        return 'support_agent';
      default:
        return 'arrow_forward';
    }
  };

  return (
    <>
    <header data-cms-section="global_navbar" className="fixed top-0 left-0 right-0 w-full z-50 bg-surface-container-low/95 backdrop-blur-xl shadow-[0_1px_8px_rgba(15,23,42,0.08)] border-b border-surface-container-high/60">
      <div className="h-16 sm:h-20 max-w-[1600px] mx-auto px-2.5 sm:px-4 xl:px-4 2xl:px-5 flex items-center justify-between gap-1.5 sm:gap-2 xl:gap-2 2xl:gap-3">
        {/* Brand & Nav */}
        <div className="flex items-center gap-1.5 xl:gap-2 2xl:gap-3 shrink-0">
          <Link href="/" className="flex items-center gap-2 group shrink-0">
            <Image
              alt="HEX"
              src={logoError ? '/assets/hex-logo.png' : brandLogo}
              width={120}
              height={32}
              className="h-5 sm:h-6 2xl:h-7 w-auto object-contain"
              priority
              onError={() => setLogoError(true)}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-0 2xl:gap-0.5">
            {navLinks.map((item) => {
              const active = isActive(item.href);
              const isProducts = item.href === '/products';

              const linkClasses = `py-2 px-1 xl:px-1.5 2xl:px-2 text-[11px] 2xl:text-[12.5px] font-body-sm whitespace-nowrap transition-all duration-200 flex items-center gap-0.5 2xl:gap-1 border-b-2 ${
                active
                  ? 'text-primary font-bold border-primary'
                  : 'text-on-surface-variant hover:text-primary border-transparent hover:border-primary/60 font-medium'
              }`;

              if (isProducts) {
                return (
                  <div key={item.key || item.href} className="relative group/mega">
                    <Link
                      href="/products"
                      className={linkClasses}
                    >
                      <span>{isArabic ? item.ar : item.en}</span>
                      <span
                        className="inline-flex items-center justify-center text-primary"
                        title={isArabic ? 'معتمد' : 'Verified'}
                        aria-label={isArabic ? 'معتمد' : 'Verified'}
                      >
                        <span className="material-symbols-outlined text-[15px] sm:text-[16px] leading-none select-none text-primary">
                          verified
                        </span>
                      </span>
                      <span className="material-symbols-outlined text-[13px] text-tertiary group-hover/mega:rotate-180 transition-transform">
                        expand_more
                      </span>
                    </Link>

                    {/* Floating 3 Main Categories Dropdown */}
                    <div className="absolute top-full start-0 pt-2 opacity-0 translate-y-2 pointer-events-none group-hover/mega:opacity-100 group-hover/mega:translate-y-0 group-hover/mega:pointer-events-auto transition-all duration-200 z-50 w-72">
                      <div className="p-2 rounded-2xl bg-surface-container-lowest border border-surface-container-high shadow-2xl space-y-1">
                        <Link
                          href="/products"
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-surface-container text-xs font-bold text-on-surface transition-colors"
                        >
                          <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                            <span className="material-symbols-outlined text-[16px]">grid_view</span>
                          </span>
                          <span>{isArabic ? 'جميع المنتجات والأنظمة' : 'All Products & Systems'}</span>
                        </Link>
                        <div className="h-px bg-surface-container-high my-1"></div>
                        {categoriesList.map((mc) => (
                          <Link
                            key={mc.id}
                            href={`/products/category/${encodeURIComponent(mc.id)}`}
                            className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl hover:bg-surface-container text-xs transition-colors group/item"
                          >
                            <span className="w-7 h-7 rounded-lg bg-surface-container-high text-secondary flex items-center justify-center group-hover/item:text-primary group-hover/item:bg-primary/10 transition-colors shrink-0">
                              <span className="material-symbols-outlined text-[16px]">{mc.icon}</span>
                            </span>
                            <div className="flex flex-col min-w-0">
                              <span className="font-bold text-on-surface group-hover/item:text-primary transition-colors truncate">
                                {isArabic ? mc.nameAr : mc.nameEn}
                              </span>
                              {mc.count !== null && (
                                <span className="font-label-metric text-[10px] text-tertiary">
                                  {mc.count} {isArabic ? 'منتجات' : 'Products'}
                                </span>
                              )}
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.key || item.href}
                  href={item.href}
                  className={linkClasses}
                >
                  <span>{isArabic ? item.ar : item.en}</span>
                  {item.badge && (
                    <span className="font-label-metric text-[9px] 2xl:text-[10px] px-1.5 py-0.5 rounded-full bg-primary text-white font-bold shadow-sm whitespace-nowrap leading-none">
                      {isArabic ? item.badge.ar : item.badge.en}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right Action Icons & Buttons */}
        <div className="flex items-center gap-1 sm:gap-1.5 2xl:gap-2 shrink-0">
          {/* Global Site Search Button */}
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label={isArabic ? 'البحث في الموقع (Ctrl+K)' : 'Search site (Ctrl+K)'}
            title={isArabic ? 'البحث في الموقع (Ctrl+K)' : 'Search site (Ctrl+K)'}
            className="w-8 h-8 sm:w-auto sm:h-8 2xl:h-9 sm:px-2 2xl:px-3 rounded-lg sm:rounded-full bg-surface-container hover:bg-surface-container-high border border-surface-container-high text-on-surface hover:text-primary flex items-center justify-center gap-1 2xl:gap-1.5 shrink-0 transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[17px] 2xl:text-[19px]">search</span>
            <span className="hidden sm:inline text-[11px] 2xl:text-xs font-semibold text-on-surface-variant">
              {isArabic ? 'بحث' : 'Search'}
            </span>
          </button>

          {/* Language Switcher Button Group (AR / EN) */}
          <div className="flex items-center p-0.5 rounded-full bg-surface-container border border-surface-container-high text-xs font-semibold shrink-0 shadow-inner">
            <button
              type="button"
              onClick={() => setLanguage('ar')}
              aria-label="AR - العربية"
              className={`transition-all px-1.5 2xl:px-2.5 py-0.5 2xl:py-1 rounded-full cursor-pointer font-bold text-[10.5px] 2xl:text-xs ${
                isArabic
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-tertiary hover:text-on-surface'
              }`}
            >
              <span>AR</span>
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-label="EN - English"
              className={`transition-all px-1.5 2xl:px-2.5 py-0.5 2xl:py-1 rounded-full cursor-pointer font-bold text-[10.5px] 2xl:text-xs ${
                !isArabic
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-tertiary hover:text-on-surface'
              }`}
            >
              <span>EN</span>
            </button>
          </div>

          {/* Customer Account Button / Dropdown */}
          {isAuthenticated && customer ? (
            <div className="relative group/account">
              <Link
                href={customer.is_distributor ? '/distributor-portal' : '/account'}
                className="inline-flex items-center gap-1 2xl:gap-1.5 px-1.5 xl:px-2 2xl:px-2.5 py-1 xl:py-1.5 2xl:py-2 rounded-full bg-surface-container hover:bg-surface-container-high border border-surface-container-high text-on-surface text-[11px] 2xl:text-xs font-bold transition-all shadow-sm"
              >
                <span className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center text-[10px] font-black shrink-0">
                  {customer.name?.charAt(0)?.toUpperCase() || 'U'}
                </span>
                <span className="hidden md:inline max-w-[64px] 2xl:max-w-[85px] truncate">
                  {customer.name.split(' ')[0]}
                </span>
                <span className="material-symbols-outlined text-[14px] text-tertiary">
                  expand_more
                </span>
              </Link>

              {/* Hover Dropdown */}
              <div className="absolute top-full end-0 pt-2 opacity-0 translate-y-1 pointer-events-none group-hover/account:opacity-100 group-hover/account:translate-y-0 group-hover/account:pointer-events-auto transition-all duration-150 z-50 w-56">
                <div className="p-2 rounded-2xl bg-surface-container-lowest border border-surface-container-high shadow-2xl space-y-1">
                  <div className="px-3 py-2 border-b border-surface-container-high/40">
                    <p className="text-xs font-bold text-on-surface truncate">{customer.name}</p>
                    <p className="text-[11px] text-on-surface-variant truncate">{customer.email}</p>
                  </div>
                  {customer.is_distributor && (
                    <Link
                      href="/distributor-portal"
                      className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-on-surface hover:bg-surface-container hover:text-primary transition-colors"
                    >
                      <span className="material-symbols-outlined text-[16px] text-primary">storefront</span>
                      <span>{isArabic ? 'بوابة الموزعين' : 'Distributor Portal'}</span>
                    </Link>
                  )}
                  {!customer.is_distributor && (
                    <Link
                      href="/account"
                      className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-on-surface hover:bg-surface-container hover:text-primary transition-colors"
                    >
                      <span className="material-symbols-outlined text-[16px] text-primary">dashboard</span>
                      <span>{isArabic ? 'بوابة العميل' : 'Customer Portal'}</span>
                    </Link>
                  )}
                  <Link
                    href="/account?tab=inquiries"
                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-on-surface hover:bg-surface-container hover:text-primary transition-colors"
                  >
                    <span className="material-symbols-outlined text-[16px] text-secondary">receipt_long</span>
                    <span>{isArabic ? 'استشاراتي (CRM)' : 'My Inquiries'}</span>
                  </Link>
                  <Link
                    href="/account?tab=cfm"
                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-on-surface hover:bg-surface-container hover:text-primary transition-colors"
                  >
                    <span className="material-symbols-outlined text-[16px] text-primary">calculate</span>
                    <span>{isArabic ? 'حسابات CFM المحفوظة' : 'Saved CFM'}</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => logout()}
                    className="w-full text-start flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-error hover:bg-error/10 transition-colors cursor-pointer border-t border-surface-container-high/40 mt-1"
                  >
                    <span className="material-symbols-outlined text-[16px]">logout</span>
                    <span>{isArabic ? 'تسجيل الخروج' : 'Logout'}</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <Link
              href="/login"
              className="inline-flex items-center gap-1 2xl:gap-1.5 px-2 2xl:px-2.5 py-1.5 2xl:py-2 rounded-full border border-surface-container-high hover:border-primary/50 text-on-surface hover:text-primary text-[11px] 2xl:text-xs font-semibold transition-all shrink-0"
              title={isArabic ? 'دخول العملاء' : 'Customer Sign In'}
              aria-label={isArabic ? 'دخول العملاء' : 'Customer Sign In'}
            >
              <span className="material-symbols-outlined text-[16px] 2xl:text-[17px] text-primary shrink-0">
                account_circle
              </span>
              <span className="hidden md:inline whitespace-nowrap">
                {isArabic ? 'دخول العميل' : 'Sign In'}
              </span>
            </Link>
          )}

          {/* Request a Quote: full pill on tablet/desktop, compact icon button on mobile to prevent header overflow */}
          <Link
            href={quoteUrl}
            className="hidden sm:inline-flex items-center justify-center gap-1.5 px-2.5 2xl:px-3.5 py-1.5 2xl:py-2 rounded-full bg-primary-container text-on-primary-container font-body-sm text-[11px] 2xl:text-[12.5px] font-bold tracking-normal hover:bg-inverse-primary hover:text-white shadow-[0_0_16px_rgba(229,25,36,0.35)] transition-all shrink-0 whitespace-nowrap group"
          >
            <svg
              className="w-3.5 h-3.5 2xl:w-4 2xl:h-4 shrink-0 transition-transform group-hover:scale-105"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect width="8" height="4" x="8" y="2" rx="1.5" />
              <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
              <line x1="9" y1="12" x2="15" y2="12" />
              <line x1="9" y1="16" x2="15" y2="16" />
            </svg>
            <span>{quoteTitle}</span>
          </Link>
          <Link
            href={quoteUrl}
            aria-label={quoteTitle}
            title={quoteTitle}
            className="sm:hidden w-8 h-8 rounded-lg bg-primary-container text-on-primary-container flex items-center justify-center shrink-0 hover:bg-inverse-primary hover:text-white transition-colors shadow-sm"
          >
            <svg
              className="w-[18px] h-[18px] shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect width="8" height="4" x="8" y="2" rx="1.5" />
              <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
              <line x1="9" y1="12" x2="15" y2="12" />
              <line x1="9" y1="16" x2="15" y2="16" />
            </svg>
          </Link>

          {/* Dark Mode Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="theme-toggle w-8 h-8 2xl:w-9 2xl:h-9 rounded-lg bg-surface-container-high text-on-surface hover:text-primary flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined theme-icon text-[18px] 2xl:text-[20px]">
              {isDark ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          {/* Mobile Menu Hamburger */}
          <button
            ref={hamburgerRef}
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={isArabic ? 'القائمة' : 'Menu'}
            className="xl:hidden w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-surface-container-high text-on-surface flex items-center justify-center shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Backdrop */}
      {mobileOpen && (
        <div
          role="button"
          tabIndex={0}
          aria-label={isArabic ? 'إغلاق القائمة' : 'Close navigation menu'}
          className="fixed inset-0 top-16 sm:top-20 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300 xl:hidden cursor-pointer touch-manipulation"
          onClick={() => setMobileOpen(false)}
          onTouchEnd={(e) => {
            e.preventDefault();
            setMobileOpen(false);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              setMobileOpen(false);
            }
          }}
        />
      )}

      {/* Mobile Drawer Panel */}
      {mobileOpen && (
        <nav
          ref={mobileNavRef}
          aria-label="Mobile Navigation"
          className="fixed top-16 sm:top-20 inset-x-0 z-50 xl:hidden border-b border-surface-container-high bg-white dark:bg-surface-container-lowest shadow-2xl rounded-b-3xl max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain animate-in slide-in-from-top-2 duration-200"
        >
          <div className="max-w-[1440px] mx-auto px-4 py-4 flex flex-col gap-1.5">
            {/* Quick Mobile Search Trigger */}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setSearchOpen(true);
              }}
              className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-surface-container border border-surface-container-high text-on-surface-variant text-xs font-semibold hover:border-primary/50 hover:text-primary transition-colors mb-1 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px] text-primary">search</span>
              <span>{isArabic ? 'ابحث في المنتجات والمقالات والموقع...' : 'Search products, articles & site...'}</span>
            </button>

            {/* Prominent Mobile Quote CTA */}
            <div className="pb-1.5">
              <Link
                href={quoteUrl}
                onClick={() => setMobileOpen(false)}
                className="w-full flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-2xl bg-gradient-to-r from-primary to-primary-container text-white font-bold text-sm shadow-[0_4px_20px_rgba(229,25,36,0.35)] hover:bg-inverse-primary active:scale-[0.98] transition-all"
              >
                <svg
                  className="w-5 h-5 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="8" height="4" x="8" y="2" rx="1.5" />
                  <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                  <line x1="9" y1="12" x2="15" y2="12" />
                  <line x1="9" y1="16" x2="15" y2="16" />
                </svg>
                <span>{quoteTitle}</span>
              </Link>
            </div>

            {/* Mobile Customer Account Card */}
            {isAuthenticated && customer ? (
              <div className="p-3 rounded-2xl bg-surface-container border border-surface-container-high/60 mb-2">
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-surface-container-high/40">
                  <div className="flex items-center gap-2 truncate">
                    <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xs shrink-0">
                      {customer.name?.charAt(0)?.toUpperCase()}
                    </span>
                    <div className="truncate">
                      <p className="font-bold text-xs text-on-surface truncate">{customer.name}</p>
                      <p className="text-[10px] text-on-surface-variant truncate">{customer.email}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => { logout(); setMobileOpen(false); }}
                    className="p-1.5 rounded-lg text-error hover:bg-error/10 text-xs font-bold transition-colors cursor-pointer"
                    title={isArabic ? 'تسجيل الخروج' : 'Logout'}
                  >
                    <span className="material-symbols-outlined text-[16px]">logout</span>
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <Link
                    href={customer?.is_distributor ? '/distributor-portal' : '/account'}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-xl bg-surface-container-lowest text-xs font-bold text-primary border border-surface-container-high/40 text-center"
                  >
                    <span className="material-symbols-outlined text-[14px]">{customer?.is_distributor ? 'storefront' : 'dashboard'}</span>
                    <span>{customer?.is_distributor ? (isArabic ? 'بوابة الموزعين' : 'Distributor portal') : (isArabic ? 'بوابة العميل' : 'Portal')}</span>
                  </Link>
                  <Link
                    href="/account?tab=inquiries"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-xl bg-surface-container-lowest text-xs font-bold text-on-surface border border-surface-container-high/40 text-center"
                  >
                    <span className="material-symbols-outlined text-[14px]">receipt_long</span>
                    <span>{isArabic ? 'استشاراتي' : 'Inquiries'}</span>
                  </Link>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2 mb-2">
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-surface-container hover:bg-surface-container-high border border-surface-container-high text-xs font-bold text-on-surface text-center transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px] text-primary">login</span>
                  <span>{isArabic ? 'دخول العملاء' : 'Sign In'}</span>
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-surface-container hover:bg-surface-container-high border border-surface-container-high text-xs font-bold text-primary text-center transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px]">person_add</span>
                  <span>{isArabic ? 'حساب جديد' : 'Register'}</span>
                </Link>
              </div>
            )}

            {navLinks.map((item) => {
              const active = isActive(item.href);
              const isProducts = item.href === '/products';
              const iconName = getNavIcon(item.href);

              if (isProducts) {
                return (
                  <div key={item.key || item.href} className="space-y-1">
                    <div
                      className={`px-3 py-2.5 rounded-xl font-body-md text-sm flex items-center justify-between transition-all ${
                        active
                          ? 'bg-primary/10 text-primary font-bold'
                          : 'text-on-surface hover:bg-surface-container font-medium'
                      }`}
                    >
                      <Link
                        href="/products"
                        onClick={() => setMobileOpen(false)}
                        className="flex-1 flex items-center gap-2.5 min-h-[36px]"
                      >
                        <span className={`material-symbols-outlined text-[19px] ${active ? 'text-primary' : 'text-tertiary'}`}>
                          {iconName}
                        </span>
                        <span>{isArabic ? item.ar : item.en}</span>
                        <span className="material-symbols-outlined text-primary text-[15px] leading-none select-none">
                          verified
                        </span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                        className="p-1.5 rounded-lg hover:bg-surface-container-high text-tertiary hover:text-on-surface transition-colors"
                        aria-label="Toggle categories"
                      >
                        <span
                          className={`material-symbols-outlined text-[18px] transition-transform duration-200 ${
                            mobileProductsOpen ? 'rotate-180 text-primary' : ''
                          }`}
                        >
                          expand_more
                        </span>
                      </button>
                    </div>

                    {/* Nested 3 Main Categories */}
                    {mobileProductsOpen && (
                      <div className="ps-3 pe-1 py-1.5 space-y-1 border-s-2 border-primary/30 ms-4 animate-in slide-in-from-top-1 duration-150">
                        <Link
                          href="/products"
                          onClick={() => setMobileOpen(false)}
                          className="px-3 py-2 rounded-xl text-xs font-semibold text-on-surface-variant hover:text-primary hover:bg-surface-container flex items-center gap-2.5 min-h-[36px] transition-colors"
                        >
                          <span className="material-symbols-outlined text-[16px] text-primary">grid_view</span>
                          <span>{isArabic ? 'عرض جميع المنتجات والأنظمة' : 'View All Products & Systems'}</span>
                        </Link>
                        {categoriesList.map((mc) => (
                          <Link
                            key={mc.id}
                            href={`/products/category/${encodeURIComponent(mc.id)}`}
                            onClick={() => setMobileOpen(false)}
                            className="px-3 py-2 rounded-xl text-xs font-semibold text-on-surface-variant hover:text-primary hover:bg-surface-container flex items-center justify-between gap-2.5 min-h-[36px] transition-colors"
                          >
                            <div className="flex items-center gap-2.5 truncate">
                              <span className="material-symbols-outlined text-[16px] text-secondary">
                                {mc.icon}
                              </span>
                              <span className="truncate">{isArabic ? mc.nameAr : mc.nameEn}</span>
                            </div>
                            {mc.count !== null && (
                              <span className="text-[10px] font-mono text-tertiary px-1.5 py-0.5 rounded bg-surface-container-high/60 shrink-0">
                                {mc.count}
                              </span>
                            )}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.key || item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-2.5 rounded-xl font-body-md text-sm flex items-center justify-between transition-all min-h-[44px] ${
                    active
                      ? 'bg-primary/10 text-primary font-bold shadow-sm'
                      : 'text-on-surface hover:bg-surface-container font-medium'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`material-symbols-outlined text-[19px] ${active ? 'text-primary' : 'text-tertiary'}`}>
                      {iconName}
                    </span>
                    <span>{isArabic ? item.ar : item.en}</span>
                  </div>
                  {item.badge ? (
                    <span className="font-label-metric text-[9px] px-2 py-0.5 rounded-full bg-primary text-white font-bold shadow-sm whitespace-nowrap leading-none">
                      {isArabic ? item.badge.ar : item.badge.en}
                    </span>
                  ) : (
                    <span className="material-symbols-outlined text-[16px] text-tertiary/60 rtl:rotate-180">
                      chevron_right
                    </span>
                  )}
                </Link>
              );
            })}

            {/* Bottom Quick Action Row */}
            <div className="flex items-center justify-between gap-2 pt-3 mt-1.5 border-t border-surface-container-high/80">
              <a
                href={`tel:${phoneNumber.replace(/\s+/g, '')}`}
                className="flex items-center gap-2 text-on-surface font-label-technical text-xs font-semibold hover:text-primary transition-colors py-1.5 min-w-0 truncate"
              >
                <div className="w-7 h-7 rounded-lg bg-secondary/15 text-secondary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[16px]">call</span>
                </div>
                <span dir="ltr" className="truncate">{phoneNumber}</span>
              </a>

              <div className="flex items-center gap-1.5 shrink-0">
                {/* Mobile Drawer Theme Toggle */}
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                  className="w-7 h-7 rounded-full bg-surface-container border border-surface-container-high flex items-center justify-center text-on-surface hover:text-primary transition-colors cursor-pointer"
                  title={isDark ? (isArabic ? 'الوضع النهاري' : 'Light Mode') : (isArabic ? 'الوضع الليلي' : 'Dark Mode')}
                >
                  <span className="material-symbols-outlined text-[15px]">
                    {isDark ? 'light_mode' : 'dark_mode'}
                  </span>
                </button>

                {/* Language Switcher */}
                <div className="flex items-center p-0.5 rounded-full bg-surface-container border border-surface-container-high text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => { setLanguage('ar'); setMobileOpen(false); }}
                    className={`px-2.5 py-1 rounded-full transition-all cursor-pointer font-bold text-xs ${isArabic ? 'bg-primary text-white shadow-sm' : 'text-tertiary hover:text-on-surface'}`}
                  >
                    AR
                  </button>
                  <button
                    type="button"
                    onClick={() => { setLanguage('en'); setMobileOpen(false); }}
                    className={`px-2.5 py-1 rounded-full transition-all cursor-pointer font-bold text-xs ${!isArabic ? 'bg-primary text-white shadow-sm' : 'text-tertiary hover:text-on-surface'}`}
                  >
                    EN
                  </button>
                </div>
              </div>
            </div>
          </div>
        </nav>
      )}
    </header>
    <SiteSearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
