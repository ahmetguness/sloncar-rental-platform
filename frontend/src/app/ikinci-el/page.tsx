/* eslint-disable react-refresh/only-export-components */
import { pageMetadata, absoluteUrl } from '../../utils/seo';
import { SecondHand } from '../../_pages/SecondHand';
import { getPublicCarsPage } from '../../services/publicCars';

export const metadata = pageMetadata('/ikinci-el', 'Manisa İkinci El Satılık Araçlar',
  'Yaman Filo’nun Manisa’daki ikinci el araç ilanlarını, satış fiyatlarını ve araç özelliklerini inceleyin.',
);

export default async function Page() {
  const initialFleet = await getPublicCarsPage(1, 12, 'SALE').catch((error: unknown) => {
    console.warn('Initial sale fleet request unavailable:', error instanceof Error ? error.message : String(error));
    return undefined;
  });

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Manisa 2. El Araç Fiyatları',
    description: 'Yaman Filo’nun Manisa’daki satılık ikinci el araçları.',
    url: absoluteUrl('/ikinci-el'),
  };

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
        name: '2. El Araçlar',
        item: absoluteUrl('/ikinci-el'),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([collectionSchema, breadcrumbSchema]),
        }}
      />
      <SecondHand initialFleet={initialFleet} />
    </>
  );
}
