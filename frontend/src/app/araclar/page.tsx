import type { Metadata } from 'next';
import Link from 'next/link';
import { CalendarDays } from 'lucide-react';
import { CarCard } from '../../components/CarCard';
import { Layout } from '../../components/layout/Layout';
import { getPublicCars } from '../../services/publicCars';

const title = 'Manisa Kiralık Araçlar';
const description = 'Yaman Filo’nun Manisa kiralık araç filosunu inceleyin. Araçların günlük fiyatlarını, özelliklerini ve kiralama koşullarını karşılaştırın.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/araclar' },
  openGraph: {
    title: `${title} | Yaman Filo`,
    description,
    url: '/araclar',
    siteName: 'Yaman Filo',
    locale: 'tr_TR',
    images: ['/og-image.jpg'],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/og-image.jpg'] },
};

const breadcrumbs = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: 'https://yamanfilo.com/' },
    { '@type': 'ListItem', position: 2, name: 'Kiralık Araçlar', item: 'https://yamanfilo.com/araclar' },
  ],
};

export default async function RentalCarsPage() {
  const cars = await getPublicCars('RENTAL').catch((error: unknown) => {
    console.error('Rental fleet request failed', error);
    return null;
  });

  return (
    <Layout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
        <header className="mb-8 rounded-3xl bg-[#171717] bg-[radial-gradient(ellipse_at_top,#393939,transparent_70%)] px-5 py-12 text-center sm:mb-10 sm:px-10 sm:py-16">
          <h1 className="mx-auto max-w-3xl text-4xl font-black tracking-tight text-white sm:text-6xl">{title}</h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-gray-300 sm:text-lg">
            Günlük fiyatları ve araç özelliklerini karşılaştırın, kiralama koşullarını inceleyin.
          </p>
          <Link href="/" className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#171717] transition-colors hover:bg-gray-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
            <CalendarDays size={18} aria-hidden="true" /> Tarihe göre araç ara
          </Link>
        </header>

        {cars?.length ? (
          <ul className="flex flex-wrap justify-center gap-5 lg:gap-6">
            {cars.map((car) => (
              <li key={car.id} className="w-full max-w-md sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-3rem)/3)]">
                <CarCard car={car} detailLink />
              </li>
            ))}
          </ul>
        ) : (
          <p role="status" className="mx-auto max-w-xl rounded-2xl border border-gray-200 bg-white p-6 text-center text-gray-800">
            {cars ? 'Şu anda listelenen kiralık araç bulunmuyor.' : 'Araç listesi şu anda yüklenemiyor.'}{' '}
            Kiralama seçenekleri için <a className="font-semibold underline" href="tel:+902362573232">0236 257 32 32</a> numarasından bize ulaşabilirsiniz.
          </p>
        )}
      </div>
    </Layout>
  );
}
