/* eslint-disable react-refresh/only-export-components */
import { pageMetadata, absoluteUrl } from '../utils/seo';
import { Layout } from '../components/layout/Layout';
import { Home } from '../_pages/Home';
import { getPublicCarsPage } from '../services/publicCars';
import { COMPANY_INFO, HOME_FAQS } from '../constants/company';

export const metadata = pageMetadata(
  '/',
  'Manisa Araç Kiralama & Kurumsal Filo',
  'Manisa Şehzadeler ve Yunusemre Muradiye şubeleriyle günlük araç kiralama, Manisa OSB uzun dönem kurumsal filo kiralama ve İzmir Havalimanı teslimatı. Yaman Filo araçlarını ve güncel fiyatlarını inceleyin.',
);

const [sehzadelerBranch, muradiyeBranch] = COMPANY_INFO.branches;

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'AutoRental',
  name: COMPANY_INFO.brandName,
  legalName: COMPANY_INFO.legalName,
  alternateName: 'Yaman Filo Rent A Car Manisa',
  description:
    '2013 yılından bu yana Manisa Şehzadeler ve Yunusemre Muradiye şubeleriyle günlük, aylık ve Manisa OSB odaklı uzun dönem kurumsal araç kiralama hizmeti sunan tescilli rent a car ve filo yönetim markası.',
  image: absoluteUrl('/logo.jpg'),
  '@id': absoluteUrl('/#isletme'),
  logo: absoluteUrl('/logo.jpg'),
  foundingDate: COMPANY_INFO.foundingYear,
  taxID: COMPANY_INFO.taxId,
  priceRange: '₺₺',
  url: absoluteUrl('/'),
  telephone: COMPANY_INFO.phones.landline.e164,
  email: COMPANY_INFO.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: sehzadelerBranch.streetAddress,
    addressLocality: sehzadelerBranch.district,
    addressRegion: sehzadelerBranch.city,
    postalCode: sehzadelerBranch.postalCode,
    addressCountry: sehzadelerBranch.country,
  },
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: COMPANY_INFO.phones.landline.e164,
      contactType: 'customer service',
      areaServed: 'TR',
      availableLanguage: 'Turkish',
    },
    {
      '@type': 'ContactPoint',
      telephone: COMPANY_INFO.phones.mobile.e164,
      contactType: 'reservations',
      areaServed: 'TR',
      availableLanguage: 'Turkish',
    },
  ],
  areaServed: [
    { '@type': 'City', name: 'Manisa' },
    { '@type': 'AdministrativeArea', name: 'Şehzadeler' },
    { '@type': 'AdministrativeArea', name: 'Yunusemre' },
    { '@type': 'Place', name: 'Manisa Organize Sanayi Bölgesi (MOSB)' },
    { '@type': 'Airport', name: 'İzmir Adnan Menderes Havalimanı', iataCode: 'ADB' },
  ],
  department: [
    {
      '@type': 'AutoRental',
      '@id': absoluteUrl('/#muradiye-sube'),
      name: muradiyeBranch.name,
      telephone: muradiyeBranch.phone,
      url: absoluteUrl('/manisa-osb-filo-kiralama'),
      address: {
        '@type': 'PostalAddress',
        streetAddress: muradiyeBranch.streetAddress,
        addressLocality: muradiyeBranch.district,
        addressRegion: muradiyeBranch.city,
        postalCode: muradiyeBranch.postalCode,
        addressCountry: muradiyeBranch.country,
      },
      parentOrganization: { '@id': absoluteUrl('/#isletme') },
    },
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Yaman Filo Araç Kiralama ve Filo Hizmetleri',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Manisa Günlük ve Aylık Araç Kiralama',
          url: absoluteUrl('/manisa-gunluk-arac-kiralama'),
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Manisa OSB Uzun Dönem Kurumsal Filo Kiralama (12–36 Ay)',
          url: absoluteUrl('/manisa-osb-filo-kiralama'),
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'İzmir Adnan Menderes Havalimanı – Manisa Araç Teslimatı',
          url: absoluteUrl('/izmir-havalimanindan-manisaya-arac-kiralama'),
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Yaman Plus Ekspertiz Garantili 2. El Araç Satışı',
          url: absoluteUrl('/ikinci-el'),
        },
      },
    ],
  },
  sameAs: [
    COMPANY_INFO.social.instagram,
    COMPANY_INFO.social.facebook,
  ],
};

const webSiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: COMPANY_INFO.brandName,
  url: absoluteUrl('/'),
  inLanguage: 'tr-TR',
  publisher: { '@id': localBusinessSchema['@id'] },
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Araç Kiralama ve Filo Yönetimi',
  provider: { '@id': localBusinessSchema['@id'] },
  areaServed: [
    { '@type': 'City', name: 'Manisa' },
    { '@type': 'Place', name: 'Manisa Organize Sanayi Bölgesi' },
    { '@type': 'Airport', name: 'İzmir Adnan Menderes Havalimanı' },
  ],
  description:
    'Manisa Şehzadeler ve Yunusemre Muradiye şubeleriyle günlük rent a car, Manisa OSB kurumsal uzun dönem filo kiralama ve İzmir Havalimanı araç teslimat hizmeti.',
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQS.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

export default async function Page() {
  const initialFleet = await getPublicCarsPage(1, 6, 'RENTAL').catch((error: unknown) => {
    console.warn('Initial rental fleet request unavailable:', error instanceof Error ? error.message : String(error));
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
            faqSchema,
          ]).replace(/</g, '\\u003c'),
        }}
      />
      <Layout>
        <Home initialFleet={initialFleet} />
      </Layout>
    </>
  );
}
