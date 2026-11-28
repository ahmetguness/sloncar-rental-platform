/* eslint-disable react-refresh/only-export-components */
import { Metadata } from 'next';
import { Layout } from '../components/layout/Layout';
import { Home } from '../_pages/Home';
import { getPublicCarsPage } from '../services/publicCars';

const title = 'Manisa Araç Kiralama | Yaman Filo';
const description = 'Manisa Şehzadeler’de günlük araç kiralama ve uzun dönem filo kiralama. Yaman Filo’nun araçlarını, günlük fiyatlarını ve kiralama koşullarını inceleyin.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title,
    description,
    siteName: 'Yaman Filo',
    locale: 'tr_TR',
    type: 'website',
    url: 'https://yamanfilo.com',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og-image.jpg'],
  },
};

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'AutoRental',
  name: 'Yaman Filo',
  image: 'https://yamanfilo.com/logo.jpg',
  '@id': 'https://yamanfilo.com/#isletme',
  logo: 'https://yamanfilo.com/logo.jpg',
  foundingDate: '2013',
  url: 'https://yamanfilo.com',
  telephone: '+902362573232',
  email: 'info@yamanfilo.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Arda Mah. 3202 Sk. 7/C',
    addressLocality: 'Şehzadeler',
    addressRegion: 'Manisa',
    postalCode: '45020',
    addressCountry: 'TR',
  },
  sameAs: [
    'https://www.instagram.com/yamanfilotr',
    'https://www.facebook.com/yamanfilo',
  ],
};

const webSiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Yaman Filo',
  url: 'https://yamanfilo.com',
  inLanguage: 'tr-TR',
  publisher: { '@id': localBusinessSchema['@id'] },
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Araç Kiralama',
  provider: { '@id': localBusinessSchema['@id'] },
  areaServed: {
    '@type': 'City',
    name: 'Manisa',
  },
  description:
    'Yaman Filo, Manisa\'da günlük, haftalık ve uzun dönem araç kiralama hizmeti sunan güvenilir bir firmadır.',
};

export default async function Page() {
  const initialFleet = await getPublicCarsPage(1, 6, 'RENTAL').catch((error: unknown) => {
    console.error('Initial rental fleet request failed', error);
    return undefined;
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            localBusinessSchema,
            webSiteSchema,
            serviceSchema,
          ]).replace(/</g, '\\u003c'),
        }}
      />
      <Layout>
        <Home initialFleet={initialFleet} />
      </Layout>
    </>
  );
}
