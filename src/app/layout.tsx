import type { Metadata } from 'next';
import './globals.css';
import { LanguageProvider } from '@/contexts/language-context';
import LuxuryPreloader from '@/components/luxury-preloader';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'Maison Collective - Premium Luxury Group',
  description:
    'Discover excellence across generations. Explore our heritage of craftsmanship, innovation, and sustainable luxury.',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://maison-collective.com',
    siteName: 'Maison Collective',
    title: 'Maison Collective - Premium Luxury Group',
    description: 'Discover excellence across generations',
    images: [
      {
        url: '/og-image.jpg', // This will be a placeholder
        width: 1200,
        height: 630,
        alt: 'Maison Collective',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Maison Collective',
    description: 'Premium Luxury Group',
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-icon.png',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <meta name="theme-color" content="#f5f3f0" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#1a1816" media="(prefers-color-scheme: dark)" />
      </head>
      <body className="font-body antialiased bg-background text-foreground">
        <LanguageProvider>
          <LuxuryPreloader />
          <div className="relative z-10">{children}</div>
          <Toaster />
        </LanguageProvider>
      </body>
    </html>
  );
}
