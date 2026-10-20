'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';

export default function Header() {
  const pathname = usePathname();
  const { setLanguage, isArabic } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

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

  const navLinks = [
    { ar: 'الرئيسية', en: 'Home', href: '/' },
    { ar: 'حول HEX', en: 'About HEX', href: '/about' },
    { ar: 'المشاريع', en: 'Projects', href: '/projects' },
    { ar: 'المنتجات', en: 'Products', href: '/products', badge: { ar: 'معتمد', en: 'Certified' } },
    { ar: 'كن موزعاً', en: 'Become a Distributor', href: '/contact' },
    { ar: 'حاسبة CFM', en: 'CFM Calculator', href: '/cfm-calculator' },
    { ar: 'اتصل بنا', en: 'Contact Us', href: '/contact' },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <header className="fixed top-0 left-0 right-0 w-full z-50 bg-surface-container-low/95 backdrop-blur-xl shadow-[0_1px_8px_rgba(15,23,42,0.08)] border-b border-surface-container-high/60">
      <div className="h-16 sm:h-20 max-w-[1440px] mx-auto px-3 sm:px-4 lg:px-6 xl:px-8 flex items-center justify-between gap-2">
        {/* Brand & Nav */}
        <div className="flex items-center gap-2 xl:gap-3 2xl:gap-6 shrink-0 min-w-0">
          <Link href="/" className="flex items-center gap-2 group shrink-0">
            <Image
              alt="HEX"
              src="/assets/hex-logo.png"
              width={120}
              height={32}
              className="h-6 sm:h-7 2xl:h-8 w-auto object-contain"
              priority
            />
            <span className="hidden sm:block w-px h-5 bg-surface-container-highest"></span>
            <span className="hidden sm:block font-label-metric text-[10px] 2xl:text-label-metric text-secondary tracking-widest uppercase whitespace-nowrap">
              INDUSTRIAL KSA
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-0.5 2xl:gap-1 shrink-0">
            {navLinks.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href + item.en}
                  href={item.href}
                  className={`px-1.5 2xl:px-2.5 py-1.5 2xl:py-2 text-[11px] 2xl:text-[13px] font-body-sm rounded-lg whitespace-nowrap transition-all flex items-center gap-1 ${
                    active
                      ? 'bg-surface-container-high text-primary font-bold shadow-inner'
                      : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                  }`}
                >
                  <span>{isArabic ? item.ar : item.en}</span>
                  {item.badge && (
                    <span className="font-label-metric text-[9px] 2xl:text-[10px] px-1 py-0.2 rounded bg-primary-container text-on-primary-container font-semibold">
                      {isArabic ? item.badge.ar : item.badge.en}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right Action Icons & Buttons */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          {/* Language Switcher pill */}
          <div className="flex items-center gap-0.5 px-2 py-1 rounded bg-surface-container text-on-surface-variant font-label-technical text-xs shrink-0 whitespace-nowrap">
            <button
              type="button"
              onClick={() => setLanguage('ar')}
              className={`transition-colors cursor-pointer px-1 py-0.5 rounded ${
                isArabic
                  ? 'text-primary font-bold bg-surface-container-high'
                  : 'text-tertiary hover:text-on-surface'
              }`}
            >
              AR
            </button>
            <span className="text-tertiary text-[10px]">|</span>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`transition-colors cursor-pointer px-1 py-0.5 rounded ${
                !isArabic
                  ? 'text-primary font-bold bg-surface-container-high'
                  : 'text-tertiary hover:text-on-surface'
              }`}
            >
              EN
            </button>
          </div>

          {/* Phone call pill (visible on 2xl to avoid crowding) */}
          <a
            href="tel:+966138000000"
            className="hidden 2xl:flex items-center gap-1.5 px-2.5 py-1.5 rounded text-tertiary hover:text-on-surface bg-surface-container-high transition-colors font-label-technical text-xs shrink-0 whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[15px] text-secondary">call</span>
            <span dir="ltr">+966 13 800 0000</span>
          </a>

          {/* Request a Quote pill */}
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-primary-container text-on-primary-container font-body-sm text-xs sm:text-body-sm font-bold tracking-normal hover:bg-inverse-primary hover:text-white shadow-[0_0_16px_rgba(229,25,36,0.35)] transition-all shrink-0 whitespace-nowrap"
          >
            {isArabic ? 'طلب تسعيرة' : 'Request a Quote'}
          </Link>


          {/* Dark Mode Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="theme-toggle w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-surface-container-high text-on-surface hover:text-primary flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined theme-icon text-[18px] sm:text-[20px]">
              {isDark ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          {/* Mobile Menu Hamburger */}
          <button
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

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav className="xl:hidden border-t border-surface-container-high bg-surface-container-lowest shadow-2xl">
          <div className="max-w-[1440px] mx-auto px-4 py-3 flex flex-col gap-1">
            {navLinks.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href + item.en}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-2.5 rounded-lg font-body-md text-body-md flex items-center justify-between ${
                    active
                      ? 'bg-surface-container-high text-primary font-bold'
                      : 'text-on-surface hover:bg-surface-container'
                  }`}
                >
                  <span>{isArabic ? item.ar : item.en}</span>
                  {item.badge && (
                    <span className="font-label-metric text-[10px] px-1.5 py-0.5 rounded bg-primary-container text-on-primary-container font-semibold">
                      {isArabic ? item.badge.ar : item.badge.en}
                    </span>
                  )}
                </Link>
              );
            })}
            <div className="flex items-center justify-between gap-3 pt-3 mt-2 border-t border-surface-container-high">
              <a
                href="tel:+966138000000"
                className="flex items-center gap-2 text-on-surface font-label-technical text-label-technical"
              >
                <span className="material-symbols-outlined text-[18px] text-secondary">call</span>
                <span dir="ltr">+966 13 800 0000</span>
              </a>
              <div className="flex items-center gap-2 font-label-technical text-label-technical">
                <button
                  type="button"
                  onClick={() => { setLanguage('ar'); setMobileOpen(false); }}
                  className={`px-2.5 py-1 rounded ${isArabic ? 'bg-primary-container text-white font-bold' : 'text-tertiary'}`}
                >
                  AR
                </button>
                <span className="text-tertiary">|</span>
                <button
                  type="button"
                  onClick={() => { setLanguage('en'); setMobileOpen(false); }}
                  className={`px-2.5 py-1 rounded ${!isArabic ? 'bg-primary-container text-white font-bold' : 'text-tertiary'}`}
                >
                  EN
                </button>
              </div>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
