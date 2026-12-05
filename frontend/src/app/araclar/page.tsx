import { pageMetadata, absoluteUrl } from '../../utils/seo';
import Link from 'next/link';
import { CalendarDays } from 'lucide-react';
import { CarCard } from '../../components/CarCard';
import { Layout } from '../../components/layout/Layout';
import { getPublicCars } from '../../services/publicCars';
import { RentalDateField } from './RentalDateField';

const title = 'Manisa Kiralık Araçlar';
export const metadata = pageMetadata('/araclar', title,
  'Manisa’da günlük kiralık araçları, fiyatları ve sürücü koşullarını karşılaştırın. Uzun dönem ve kurumsal filo ihtiyaçlarınız için Yaman Filo’ya ulaşın.',
);

const breadcrumbs = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: absoluteUrl('/') },
    { '@type': 'ListItem', position: 2, name: 'Kiralık Araçlar', item: absoluteUrl('/araclar') },
  ],
};

function rentalDay(value: string | string[] | undefined) {
  if (typeof value !== 'string') return '';
  const isoDay = value.replace(/^(\d{2})\/(\d{2})\/(\d{4})$/, '$3-$2-$1');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDay)) return '';
  const date = new Date(`${isoDay}T00:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === isoDay ? isoDay : '';
}

export default async function RentalCarsPage({
  searchParams,
}: {
  searchParams: Promise<{ pickupDate?: string | string[]; dropoffDate?: string | string[] }>;
}) {
  const params = await searchParams;
  const pickupDay = rentalDay(params.pickupDate);
  const dropoffDay = rentalDay(params.dropoffDate);
  const today = new Date(Date.now() + 3 * 60 * 60 * 1000).toISOString().slice(0, 10);
  const hasDateQuery = params.pickupDate !== undefined || params.dropoffDate !== undefined;
  const validDates = pickupDay >= today && dropoffDay >= pickupDay;
  const dates = validDates ? {
    pickupDate: `${pickupDay}T00:00:00+03:00`,
    dropoffDate: new Date(Date.parse(`${dropoffDay}T00:00:00+03:00`) + 86_400_000).toISOString(),
  } : undefined;
  const cars = hasDateQuery && !dates ? null : await getPublicCars('RENTAL', dates).catch((error: unknown) => {
    console.warn('Rental fleet request unavailable:', error instanceof Error ? error.message : String(error));
    return null;
  });

  const itemListSchema = cars?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Manisa Kiralık Araç Filosu — Yaman Filo',
        numberOfItems: cars.length,
        itemListElement: cars.slice(0, 20).map((car, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: absoluteUrl(`/arac/${car.id}`),
          name: `${car.brand} ${car.model} (${car.year})`,
        })),
      }
    : null;

  const schemas = itemListSchema ? [breadcrumbs, itemListSchema] : [breadcrumbs];

  return (
    <Layout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas).replace(/</g, '\\u003c') }}
      />
      <div className="mx-auto max-w-7xl px-3 pb-12 pt-24 sm:px-6 sm:pb-16 sm:pt-28 lg:px-8">
        <header className="mb-5 rounded-2xl bg-[#171717] bg-[radial-gradient(ellipse_at_top,#393939,transparent_70%)] px-4 py-6 text-center sm:mb-10 sm:rounded-3xl sm:px-10 sm:py-16">
          <h1 className="mx-auto max-w-3xl text-[clamp(1.75rem,7.5vw,2.5rem)] font-black leading-tight tracking-tight text-white sm:text-6xl">{title}</h1>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-gray-300 sm:mt-4 sm:text-lg">
            Günlük fiyatları, araç özelliklerini ve sürücü koşullarını karşılaştırın.
          </p>
          <form action="/araclar#arama-sonuclari" method="get" className="mx-auto mt-5 grid max-w-lg grid-cols-2 gap-2.5 text-left sm:mt-7 sm:flex sm:max-w-2xl sm:items-end sm:justify-center sm:gap-3">
            <RentalDateField key={`pickup-${pickupDay}`} name="pickupDate" label="Alış tarihi" day={pickupDay} today={today} />
            <RentalDateField key={`dropoff-${dropoffDay}`} name="dropoffDate" label="Dönüş tarihi" day={dropoffDay} today={today} />
            <button type="submit" className="col-span-full inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-[#171717] transition-colors hover:bg-gray-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-5">
              <CalendarDays size={18} aria-hidden="true" className="shrink-0" /> Tarihe göre araç ara
            </button>
          </form>
        </header>

        <section id="arama-sonuclari" className="scroll-mt-24 sm:scroll-mt-28" aria-label="Araç arama sonuçları">
          {hasDateQuery && !dates ? (
            <p role="alert" className="mx-auto max-w-xl rounded-2xl border border-gray-200 bg-white p-4 text-center text-sm text-gray-800 sm:p-6 sm:text-base">
              Alış tarihi bugün veya sonrası, dönüş tarihi ise alış tarihiyle aynı gün veya sonrası olmalıdır.
            </p>
          ) : cars?.length ? (
            <ul className="mx-auto grid max-w-md grid-cols-1 gap-4 sm:max-w-none sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {cars.map((car) => (
                <li key={car.id} className="min-w-0">
                  <CarCard car={car} detailLink />
                </li>
              ))}
            </ul>
          ) : (
            <p role="status" className="mx-auto max-w-xl rounded-2xl border border-gray-200 bg-white p-4 text-center text-sm text-gray-800 sm:p-6 sm:text-base">
              {cars
                ? (dates ? 'Seçilen tarihlerde müsait araç bulunamadı.' : 'Şu anda listelenen kiralık araç bulunmuyor.')
                : 'Araç listesi şu anda yüklenemiyor.'}{' '}
              Kiralama seçenekleri için <a className="font-semibold underline" href="tel:+902362573232">0236 257 32 32</a> numarasından bize ulaşabilirsiniz.
            </p>
          )}
          {hasDateQuery && (
            <Link href="/araclar" className="mt-2 inline-flex min-h-11 items-center px-2 font-semibold text-primary-600 underline">
              Tarihleri temizle
            </Link>
          )}
        </section>

        <section className="mt-6 space-y-3 rounded-2xl border border-gray-200 bg-white p-4 sm:mt-10 sm:p-6">
          <h2 className="text-lg font-bold text-[#111111] sm:text-xl">Manisa’da uzun dönem ve kurumsal filo kiralama</h2>
          <p className="text-sm leading-relaxed text-gray-700 sm:text-base">
            Uzun dönem araç kiralama veya şirketiniz için filo teklifi almak üzere kullanım sürenizi
            ve araç ihtiyacınızı bizimle paylaşın.{' '}
            <Link href="/hakkimizda#iletisim" className="font-semibold text-primary-600 hover:underline">
              Şehzadeler ve Muradiye ofislerimizin iletişim bilgileri
            </Link>
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1 text-sm">
            <Link href="/manisa-gunluk-arac-kiralama" className="font-semibold text-primary-600 hover:underline">
              Manisa Günlük Araç Kiralama Rehberi
            </Link>
            <Link href="/manisa-osb-filo-kiralama" className="font-semibold text-primary-600 hover:underline">
              Manisa OSB Uzun Dönem Filo Kiralama
            </Link>
            <Link href="/izmir-havalimanindan-manisaya-arac-kiralama" className="font-semibold text-primary-600 hover:underline">
              İzmir Havalimanı – Manisa Teslimat
            </Link>
          </div>
        </section>
      </div>
    </Layout>
  );
}
