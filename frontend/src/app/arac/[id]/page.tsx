import type { Metadata } from 'next';
import Link from 'next/link';
import { cache } from 'react';
import { notFound } from 'next/navigation';
import { ArrowLeft, Briefcase, CalendarDays, Cog, Fuel, IdCard, ShieldCheck, UserCheck, Users } from 'lucide-react';
import { CarDetail } from '../../../_pages/CarDetail';
import { ImageCarousel } from '../../../components/ui/ImageCarousel';
import { publicCarFromApi, publicCarsApiUrl } from '../../../services/publicCars';
import type { Car } from '../../../services/types';
import { translateCategory, translateFuel } from '../../../utils/translate';
import { absoluteUrl, pageMetadata, publicImageUrl } from '../../../utils/seo';

type Props = {
  params: Promise<{ id: string }>;
};

const fetchCar = cache(async (id: string): Promise<Car> => {
  if (!/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id)) notFound();

  const res = await fetch(`${publicCarsApiUrl}/cars/${encodeURIComponent(id)}`, {
    next: { revalidate: 300 },
    signal: AbortSignal.timeout(8000),
  });
  if (res.status === 404) notFound();
  if (!res.ok) throw new Error(`Car request failed: ${res.status}`);
  const { data } = await res.json();
  if (!data || data.status === 'INACTIVE') notFound();
  return publicCarFromApi(data);
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const data = await fetchCar(id);

  const isForSale = data.type === 'SALE' || Boolean(data.salePrice);
  const name = `${data.brand} ${data.model} (${data.year})`;
  const title = isForSale ? `Manisa Satılık ${name}` : `Manisa Kiralık ${name}`;
  const description = isForSale
    ? `Yaman Filo’da satılık ${name}. Satış fiyatını, kilometre bilgisini ve araç özelliklerini inceleyin.`
    : `Yaman Filo’da kiralık ${name}. Günlük fiyatı, araç özelliklerini ve sürücü koşullarını inceleyin.`;

  const image = data.images?.find((url) => publicImageUrl(url) !== undefined);
  return pageMetadata('/arac/' + data.id, title, description, image ? { url: image, alt: name } : undefined);
}

function SchemaComponent({ car, isForSale }: { car: Car; isForSale: boolean }) {
  const carUrl = absoluteUrl('/arac/' + car.id);
  const salePrice = Number(car.salePrice);
  const dailyPrice = Number(car.dailyPrice);
  const mileage = Number(car.mileage);
  const images = car.images?.map(publicImageUrl).filter((image) => image !== undefined);
  const sellerRef = { '@id': absoluteUrl('/#isletme') };

  const offers = isForSale
    ? Number.isFinite(salePrice) && salePrice > 0
      ? {
          '@type': 'Offer',
          priceCurrency: 'TRY',
          price: salePrice,
          itemCondition: 'https://schema.org/UsedCondition',
          availability: 'https://schema.org/InStock',
          url: carUrl,
          seller: sellerRef,
        }
      : undefined
    : Number.isFinite(dailyPrice) && dailyPrice > 0
      ? {
          '@type': 'Offer',
          priceCurrency: 'TRY',
          price: dailyPrice,
          businessFunction: 'http://purl.org/goodrelations/v1#LeaseOut',
          availability: 'https://schema.org/InStock',
          url: carUrl,
          seller: sellerRef,
          areaServed: { '@type': 'City', name: 'Manisa' },
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: dailyPrice,
            priceCurrency: 'TRY',
            unitCode: 'DAY',
            unitText: 'günlük',
          },
        }
      : undefined;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Car',
    name: `${car.brand} ${car.model}`,
    url: carUrl,
    image: images?.length ? images : undefined,
    description: car.description || (
      isForSale
        ? `Yaman Filo Manisa’da ekspertiz garantili satılık ${car.brand} ${car.model} (${car.year}).`
        : `Manisa’da günlük kiralık ${car.brand} ${car.model} (${car.year}).`
    ),
    brand: { '@type': 'Brand', name: car.brand },
    model: car.model,
    vehicleModelDate: String(car.year),
    bodyType: translateCategory(car.category),
    fuelType: translateFuel(car.fuel),
    seatingCapacity: car.seats,
    vehicleTransmission: car.transmission === 'AUTO' ? 'Otomatik' : 'Manuel',
    mileageFromOdometer: Number.isFinite(mileage) && mileage > 0 ? {
      '@type': 'QuantitativeValue',
      value: mileage,
      unitCode: 'KMT',
    } : undefined,
    offers,
  };

  const breadcrumb = {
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
        name: isForSale ? '2. El Araçlar' : 'Kiralık Araçlar',
        item: isForSale
          ? absoluteUrl('/ikinci-el')
          : absoluteUrl('/araclar'),
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: schema.name,
        item: carUrl,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify([schema, breadcrumb]).replace(/</g, '\\u003c'),
      }}
    />
  );
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  const car = await fetchCar(id);
  const isForSale = car.type === 'SALE' || Boolean(car.salePrice);
  return (
    <>
      <SchemaComponent car={car} isForSale={isForSale} />
      {isForSale ? <CarDetail car={car} /> : <RentalCarDetail car={car} />}
    </>
  );
}

function RentalCarDetail({ car }: { car: Car }) {
  const name = `${car.brand} ${car.model}`;
  const specs = [
    { label: 'Vites', value: car.transmission === 'AUTO' ? 'Otomatik' : 'Manuel', icon: Cog },
    { label: 'Yakıt', value: translateFuel(car.fuel), icon: Fuel },
    { label: 'Kapasite', value: `${car.seats} kişi`, icon: Users },
    { label: 'Bagaj', value: `${car.largeLuggage ?? 1} büyük, ${car.smallLuggage ?? 1} küçük`, icon: Briefcase },
    { label: 'Güvenlik', value: [car.hasAirbag ?? true ? 'Airbag' : null, car.hasABS ?? true ? 'ABS' : null].filter(Boolean).join(' · ') || 'Airbag ve ABS yok', icon: ShieldCheck },
    { label: 'Sürücü yaşı', value: `${car.minDriverAge ?? 21} yaş ve üzeri`, icon: UserCheck },
    { label: 'Ehliyet süresi', value: `En az ${car.minLicenseYear ?? 1} yıl`, icon: IdCard },
  ];

  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <header className="mb-8 rounded-3xl bg-[#171717] bg-[radial-gradient(ellipse_at_top,#393939,transparent_70%)] px-5 py-10 text-center sm:px-10 sm:py-12">
        <Link href="/araclar" className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-gray-300 hover:bg-white/10 hover:text-white">
          <ArrowLeft size={16} aria-hidden="true" /> Tüm kiralık araçlar
        </Link>
        <h1 className="mx-auto mt-3 max-w-4xl text-3xl font-black tracking-tight text-white sm:text-5xl">Manisa Kiralık {name}</h1>
        <p className="mt-3 text-sm font-medium text-gray-300">{car.year} · {translateCategory(car.category)}</p>
      </header>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
        <div className="min-w-0 rounded-3xl border border-gray-200 bg-white p-3 sm:p-4">
          <ImageCarousel images={car.images} alt={`Manisa kiralık ${name}`} aspectRatio="aspect-[4/3] sm:aspect-[16/10]" />
        </div>

        <div className="rounded-3xl border border-gray-200 bg-white p-5 sm:p-6">
          <div className="text-center">
            <p className="text-sm font-semibold text-gray-600">Günlük kiralama</p>
            <p className="mt-1 text-4xl font-black tracking-tight text-[#171717]">{Number(car.dailyPrice).toLocaleString('tr-TR')} ₺</p>
            <Link href={`/rezervasyon/${car.id}`} className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-primary-500 px-4 py-3.5 text-sm font-bold text-white transition-colors hover:bg-primary-600">
              <CalendarDays size={18} aria-hidden="true" /> Tarih seç ve rezervasyon yap
            </Link>
          </div>

          <h2 className="mb-2 mt-6 text-center text-sm font-bold text-[#171717]">Araç ve kiralama bilgileri</h2>
          <dl className="divide-y divide-gray-100">
            {specs.map(({ label, value, icon: Icon }) => (
              <div key={label} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-2.5 text-sm">
                <dt className="flex items-center gap-2 text-gray-600"><Icon size={16} aria-hidden="true" />{label}</dt>
                <dd className="font-semibold text-[#171717]">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {car.description && (
        <div className="mx-auto mt-6 max-w-3xl rounded-3xl border border-gray-200 bg-white p-6 text-center sm:p-8">
          <h2 className="text-xl font-bold text-[#171717]">Araç hakkında</h2>
          <p className="mt-3 whitespace-pre-line leading-relaxed text-gray-700">{car.description}</p>
        </div>
      )}
    </section>
  );
}
