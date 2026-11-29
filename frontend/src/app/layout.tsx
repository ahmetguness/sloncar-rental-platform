import '../index.css';
import Providers from '../components/Providers';

import type { Metadata } from 'next';
import { siteUrl } from '../utils/seo';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    template: '%s | Yaman Filo',
    default: 'Yaman Filo | Manisa Araç Kiralama & Rent A Car',
  },
  description:
    'Yaman Filo, Manisa\'da güvenilir araç kiralama hizmeti sunar. Günlük ve uzun dönem rent a car çözümlerini hemen inceleyin.',
  authors: [{ name: 'Yaman Filo', url: siteUrl }],
  creator: 'Yaman Filo',
  publisher: 'Yaman Filo',
  category: 'Araç Kiralama',
  verification: {
    google: 'kOjqG4aEkYycXGbChmO-IJLsufkwxow0YtXwd5S2YJo',
  },
  icons: {
    icon: '/favicon.jpg',
    shortcut: '/favicon.jpg',
    apple: '/favicon.jpg',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
