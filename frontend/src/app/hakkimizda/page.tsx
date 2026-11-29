/* eslint-disable react-refresh/only-export-components */
import { pageMetadata, absoluteUrl } from '../../utils/seo';
import { About } from '../../_pages/About';

export const metadata = pageMetadata('/hakkimizda', 'Hakkımızda',
  '2013’ten bu yana Manisa’da araç kiralama hizmeti sunan Yaman Filo’nun tarihçesini, markalarını ve hizmet anlayışını keşfedin.',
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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <About />
    </>
  );
}
