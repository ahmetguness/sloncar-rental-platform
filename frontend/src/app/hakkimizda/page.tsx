/* eslint-disable react-refresh/only-export-components */
import { pageMetadata, absoluteUrl } from '../../utils/seo';
import { About } from '../../_pages/About';
import { COMPANY_INFO } from '../../constants/company';

export const metadata = pageMetadata('/hakkimizda', 'Hakkımızda',
  '2013’ten bu yana Manisa’da araç kiralama hizmeti sunan Yaman Filo’nun Şehzadeler ve Muradiye şubelerini, MTSO üyeliğini ve hizmet anlayışını keşfedin.',
);

export default function Page() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Ana Sayfa',
        item: absoluteUrl('/'),
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Hakkımızda',
        item: absoluteUrl('/hakkimizda'),
      },
    ],
  };

  const aboutPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'Yaman Filo Hakkında',
    url: absoluteUrl('/hakkimizda'),
    mainEntity: {
      '@type': 'AutoRental',
      '@id': absoluteUrl('/#isletme'),
      name: COMPANY_INFO.brandName,
      legalName: COMPANY_INFO.legalName,
      foundingDate: COMPANY_INFO.foundingYear,
      telephone: COMPANY_INFO.phones.landline.e164,
      email: COMPANY_INFO.email,
      memberOf: {
        '@type': 'Organization',
        name: COMPANY_INFO.chamberMembership,
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbSchema, aboutPageSchema]).replace(/</g, '\\u003c'),
        }}
      />
      <About />
    </>
  );
}
