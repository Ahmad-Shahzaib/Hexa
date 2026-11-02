import type { Metadata, Viewport } from 'next';
import { Suspense } from 'react';
import localFont from 'next/font/local';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageTransitionLoader from '@/components/PageTransitionLoader';
import { LanguageProvider } from '@/context/LanguageContext';
import { ToastProvider } from '@/context/ToastContext';
import StoreProvider from '@/redux/StoreProvider';
import { getSiteSettings } from '@/lib/api';

const arabicUiDisplay = localFont({
  src: [
    { path: '../fonts/ArabicUIDisplayBlack.otf', weight: '400', style: 'normal' },
    { path: '../fonts/ArabicUIDisplayBlack.otf', weight: '500', style: 'normal' },
    { path: '../fonts/ArabicUIDisplayBlack.otf', weight: '600', style: 'normal' },
    { path: '../fonts/ArabicUIDisplayBlack.otf', weight: '700', style: 'normal' },
    { path: '../fonts/ArabicUIDisplayBlack.otf', weight: '800', style: 'normal' },
    { path: '../fonts/ArabicUIDisplayBlack.otf', weight: '900', style: 'normal' },
  ],
  variable: '--font-arabic-ui',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://hex.sa'),
  title: {
    default: 'HEX Industrial KSA — علامة تجارية سعودية رائدة في المواد الإنشائية والتشطيبات',
    template: '%s | HEX Industrial KSA',
  },
  description:
    'علامة تجارية سعودية رائدة في المواد الإنشائية والتشطيبات، أنظمة التهوية الميكانيكية وتدفق المياه وحلول شفاطات المطابخ ومراوح الأسطح.',
  icons: {
    icon: '/assets/hex-logo.png',
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const initialSettings = await getSiteSettings();

  return (
    <html lang="ar" dir="rtl" data-locale="ar" className={arabicUiDisplay.variable} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&family=IBM+Plex+Sans:wght@400;500;600&family=JetBrains+Mono:wght@500;600&family=Space+Grotesk:wght@600;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(localStorage.getItem('hex-theme')){localStorage.removeItem('hex-theme');}var manual=localStorage.getItem('hex-theme-preference');var systemDark=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;var isDark=manual==='dark'?true:(manual==='light'?false:systemDark);if(isDark){document.documentElement.classList.add('dark');document.documentElement.classList.remove('light');document.documentElement.setAttribute('data-theme','dark');}else{document.documentElement.classList.remove('dark');document.documentElement.classList.add('light');document.documentElement.setAttribute('data-theme','light');}}catch(e){}try{var l=localStorage.getItem('hex-language');if(!l){l='ar';}document.documentElement.lang=l;document.documentElement.dir=l==='en'?'ltr':'rtl';document.documentElement.dataset.locale=l;}catch(e){}})();`,
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        data-gramm="false"
        data-gramm_editor="false"
        data-enable-grammarly="false"
        className="bg-surface-container-lowest text-on-surface antialiased selection:bg-primary-container selection:text-on-primary-container min-h-screen"
      >
        <StoreProvider initialSettings={initialSettings}>
          <LanguageProvider>
            <ToastProvider>
              <Suspense fallback={null}>
                <PageTransitionLoader />
              </Suspense>
              <Header />
              <main id="main-content" className="pt-16 sm:pt-20 min-h-screen">
                {children}
              </main>
              <Footer />
            </ToastProvider>
          </LanguageProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
