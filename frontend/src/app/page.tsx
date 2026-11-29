/* eslint-disable react-refresh/only-export-components */
import { pageMetadata, absoluteUrl } from '../utils/seo';
import { Layout } from '../components/layout/Layout';
import { Home } from '../_pages/Home';
import { getPublicCarsPage } from '../services/publicCars';

export const metadata = pageMetadata('/', 'Manisa Araç Kiralama',
  'Manisa Şehzadeler’de günlük araç kiralama ve uzun dönem filo kiralama. Yaman Filo’nun araçlarını, günlük fiyatlarını ve sürücü koşullarını inceleyin.',
);

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'AutoRental',
  name: 'Yaman Filo',
  image: absoluteUrl('/logo.jpg'),
  '@id': absoluteUrl('/#isletme'),
  logo: absoluteUrl('/logo.jpg'),
  foundingDate: '2013',
  url: absoluteUrl('/'),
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
  url: absoluteUrl('/'),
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
  description: 'Manisa’da günlük ve uzun dönem araç kiralama hizmeti.',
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
