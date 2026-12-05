import Link from 'next/link';
import { CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import { CarCard } from '../../components/CarCard';
import { LandingContactBanner, LandingFaqSection } from '../../components/LandingBlocks';
import { Layout } from '../../components/layout/Layout';
import { COMPANY_INFO, type FaqItem } from '../../constants/company';
import { getPublicCarsPage } from '../../services/publicCars';
import { absoluteUrl, pageMetadata } from '../../utils/seo';

const path = '/manisa-gunluk-arac-kiralama';
const title = 'Manisa Günlük Araç Kiralama';

export const metadata = pageMetadata(
  path,
  title,
  'Manisa Şehzadeler ve Yunusemre Muradiye şubeleriyle günlük, haftalık ve aylık araç kiralama. KABİS uyumlu, %100 ticari rent a car kaskolu genç filoyu hemen inceleyin.',
);

const faqs: FaqItem[] = [
  {
    question: 'Manisa’da günlük araç kiralama fiyatları neye göre belirlenir?',
    answer:
      'Günlük fiyatlar seçilen aracın segmentine (Economy, Sedan, SUV), vites/yakıt tipine ve kiralama süresine göre değişir. Yaman Filo’da her aracın günlük fiyatı araç kartında şeffaf şekilde gösterilir ve gizli ücret uygulanmaz.',
  },
  {
    question: 'Günlük kiralamada yaş ve ehliyet şartı nedir?',
    answer:
      'Araç segmentine göre genellikle minimum 21 yaş ve en az 1–2 yıllık geçerli sürücü belgesi istenir. Her aracın kesin yaş ve ehliyet koşulu detay sayfasında yer alır.',
  },
  {
    question: 'Şehzadeler ve Yunusemre dışında teslimat yapılıyor mu?',
    answer:
      'Şehzadeler Merkez (Arda Mah.) ve Yunusemre Muradiye şubelerimizin yanı sıra Manisa OSB ve ön rezervasyonlu İzmir Adnan Menderes Havalimanı (ADB) teslimatları da planlanmaktadır.',
  },
  {
    question: 'Araçlarda ticari rent a car kaskosu ve KABİS bildirimi var mı?',
    answer:
      'Evet. Filomuzdaki tüm araçlar Emniyet Genel Müdürlüğü KABİS sistemine tam entegredir ve %100 ticari rent a car kaskosu ile trafiğe çıkar.',
  },
];

export default async function ManisaDailyRentalPage() {
  const fleet = await getPublicCarsPage(1, 6, 'RENTAL').catch(() => undefined);

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: absoluteUrl('/') },
        { '@type': 'ListItem', position: 2, name: title, item: absoluteUrl(path) },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Manisa Günlük ve Aylık Araç Kiralama',
      serviceType: 'Araç Kiralama',
      provider: { '@id': absoluteUrl('/#isletme') },
      areaServed: [
        { '@type': 'City', name: 'Manisa' },
        { '@type': 'AdministrativeArea', name: 'Şehzadeler' },
        { '@type': 'AdministrativeArea', name: 'Yunusemre' },
      ],
      description:
        'Manisa’da maksimum 3 yaşında, ticari rent a car kaskolu ve yetkili servis bakımlı araçlarla günlük, haftalık ve aylık kiralama hizmeti.',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    },
  ];

  return (
    <Layout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas).replace(/</g, '\\u003c') }}
      />
      <div className="mx-auto max-w-7xl space-y-12 px-4 pb-16 pt-24 sm:px-6 sm:pt-28 lg:px-8">
        <header className="rounded-3xl bg-[#171717] bg-[radial-gradient(ellipse_at_top,#393939,transparent_70%)] px-6 py-12 text-center sm:px-10 sm:py-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-gray-200">
            Şehzadeler &amp; Yunusemre
          </span>
          <h1 className="mx-auto mt-4 max-w-4xl text-3xl font-black tracking-tight text-white sm:text-5xl">
            {title}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-gray-300 sm:text-lg">
            2013’ten bu yana Manisa’da güvenilir rent a car hizmeti sunan Yaman Filo ile günlük, haftalık ve aylık araç kiralama seçeneklerini şeffaf fiyatlarla inceleyin.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/araclar"
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-primary-500 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-primary-600"
            >
              Tarih Seç ve Araç Bul
            </Link>
            <a
              href={COMPANY_INFO.phones.mobile.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/20 bg-white/10 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-white/20"
            >
              WhatsApp ile Bilgi Al
            </a>
          </div>
        </header>

        <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="space-y-4 rounded-3xl border border-[#E5E5E5] bg-white p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-500/10 text-primary-500">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-black text-[#111111]">Şeffaf Sözleşme ve Genç Filo</h2>
            </div>
            <ul className="space-y-3 text-sm font-medium text-[#555555] sm:text-base">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-500" aria-hidden="true" />
                <span>Tamamı maksimum 3 yaşında, düşük kilometreli Hatchback, Sedan ve SUV araçlar.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-500" aria-hidden="true" />
                <span>Emniyet Genel Müdürlüğü KABİS entegrasyonu ve %100 ticari rent a car kaskosu.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-500" aria-hidden="true" />
                <span>Yetkili servis bakımlı araçlar ve kiralama süresince 7/24 yol yardım desteği.</span>
              </li>
            </ul>
          </div>

          <div className="space-y-4 rounded-3xl border border-[#E5E5E5] bg-[#F5F5F5] p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-500/10 text-primary-500">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-black text-[#111111]">Manisa’daki Şubelerimiz</h2>
            </div>
            <div className="space-y-4 text-sm text-[#555555]">
              {COMPANY_INFO.branches.map((branch) => (
                <div key={branch.id} className="rounded-2xl border border-[#E5E5E5] bg-white p-4">
                  <h3 className="font-bold text-[#111111]">{branch.name}</h3>
                  <p className="mt-1">{branch.streetAddress}, {branch.district} / {branch.city}</p>
                  <p className="mt-1 text-xs font-semibold text-primary-600">{branch.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {fleet?.cars.length ? (
          <section className="space-y-6">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black tracking-tight text-[#111111] sm:text-3xl">
                  Öne Çıkan Kiralık Araçlar
                </h2>
                <p className="mt-1 text-sm font-medium text-[#666666]">
                  Manisa filomuzdaki güncel araçları ve günlük fiyatları inceleyin.
                </p>
              </div>
              <Link href="/araclar" className="text-sm font-semibold text-primary-600 hover:underline">
                Tüm filoyu gör
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {fleet.cars.map((car) => (
                <CarCard key={car.id} car={car} detailLink />
              ))}
            </div>
          </section>
        ) : null}

        <LandingFaqSection title="Manisa Günlük Kiralama Hakkında Sık Sorulanlar" faqs={faqs} />

        <LandingContactBanner
          title="Manisa’da hemen araç kiralamaya hazır mısınız?"
          description="Uygun tarihlerinizi seçerek online rezervasyon oluşturabilir veya Şehzadeler ve Muradiye şubelerimizle doğrudan iletişime geçebilirsiniz."
        />
      </div>
    </Layout>
  );
}
