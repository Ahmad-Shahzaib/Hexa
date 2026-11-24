import type { Metadata, Viewport } from 'next';
import { Suspense } from 'react';
import localFont from 'next/font/local';
import { Cairo, IBM_Plex_Sans, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FullPageLoader from '@/components/FullPageLoader';
import PageContentGate from '@/components/PageContentGate';
import { LanguageProvider } from '@/context/LanguageContext';
import { ToastProvider } from '@/context/ToastContext';
import { LoadingProvider } from '@/context/LoadingContext';
import StoreProvider from '@/redux/StoreProvider';
import { getSiteSettings, getNavigationHeader, getNavigationFooter } from '@/lib/api';
import CmsLiveSync from '@/components/CmsLiveSync';
import { getRequestLang } from '@/lib/serverLang';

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

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-cairo',
  display: 'swap',
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-plex-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-space-grotesk',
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

export const revalidate = 60;

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const lang = await getRequestLang();
  const [initialSettings, initialNavHeader, initialNavFooter] = await Promise.all([
    getSiteSettings().catch(() => ({})),
    getNavigationHeader().catch(() => null),
    getNavigationFooter().catch(() => null),
  ]);

  const fontClasses = `${arabicUiDisplay.variable} ${cairo.variable} ${ibmPlexSans.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable}`;

  return (
    <html lang={lang} dir={lang === 'en' ? 'ltr' : 'rtl'} data-locale={lang} className={fontClasses} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="http://127.0.0.1:8000" />
        <link
          rel="preload"
          as="image"
          href="/assets/hero.webp"
          fetchPriority="high"
          type="image/webp"
        />
        <link
          rel="preload"
          href="https://fonts.gstatic.com/s/materialsymbolsoutlined/v385/kJEhBvYX7BgnkSrUwT8OhrdQw4oELdPIeeII9v6oFsLjBuVY.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(localStorage.getItem('hex-theme')){localStorage.removeItem('hex-theme');}var manual=localStorage.getItem('hex-theme-preference');var systemDark=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;var isDark=manual==='dark'?true:(manual==='light'?false:systemDark);if(isDark){document.documentElement.classList.add('dark');document.documentElement.classList.remove('light');document.documentElement.setAttribute('data-theme','dark');}else{document.documentElement.classList.remove('dark');document.documentElement.classList.add('light');document.documentElement.setAttribute('data-theme','light');}}catch(e){}try{var u=new URLSearchParams(window.location.search).get('lang');var l=(u==='ar'||u==='en')?u:localStorage.getItem('hex-language');if(!l){l='ar';}try{document.cookie='hex-language='+l+'; path=/; max-age=31536000; samesite=lax';}catch(e){}document.documentElement.lang=l;document.documentElement.dir=l==='en'?'ltr':'rtl';document.documentElement.dataset.locale=l;}catch(e){}})();`,
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        data-gramm="false"
        data-gramm_editor="false"
        data-enable-grammarly="false"
        className="bg-surface-container-lowest text-on-surface antialiased selection:bg-primary-container selection:text-on-primary-container min-h-screen print:min-h-0"
      >
        <StoreProvider
          initialSettings={initialSettings}
          initialNavHeader={initialNavHeader}
          initialNavFooter={initialNavFooter}
        >
          <LanguageProvider initialLanguage={lang}>
            <Suspense fallback={null}>
              <LoadingProvider>
                <ToastProvider>
                  <CmsLiveSync
                    initialSettings={initialSettings}
                    initialNavHeader={initialNavHeader}
                    initialNavFooter={initialNavFooter}
                  />
                  <FullPageLoader />
                  <PageContentGate>
                    <Header />
                    <main id="main-content" className="pt-16 sm:pt-20 min-h-screen print:pt-0 print:min-h-0">
                      {children}
                    </main>
                    <Footer />
                  </PageContentGate>
                </ToastProvider>
              </LoadingProvider>
            </Suspense>
          </LanguageProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
