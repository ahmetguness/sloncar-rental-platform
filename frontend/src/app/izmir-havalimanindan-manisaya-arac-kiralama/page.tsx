import Link from 'next/link';
import { CheckCircle2, Clock, MapPin, Plane } from 'lucide-react';
import { LandingContactBanner, LandingFaqSection } from '../../components/LandingBlocks';
import { Layout } from '../../components/layout/Layout';
import { COMPANY_INFO, type FaqItem } from '../../constants/company';
import { absoluteUrl, pageMetadata } from '../../utils/seo';

const path = '/izmir-havalimanindan-manisaya-arac-kiralama';
const title = 'İzmir Havalimanı (ADB) – Manisa Araç Kiralama';

export const metadata = pageMetadata(
  path,
  title,
  'İzmir Adnan Menderes Havalimanı (ADB) varışlı Manisa iş ve şehir seyahatleriniz için ön rezervasyonlu araç teslimatı. Manisa merkez ve OSB şube desteğiyle Yaman Filo.',
);

const faqs: FaqItem[] = [
  {
    question: 'İzmir Adnan Menderes Havalimanı’ndan Manisa’ya araç teslimatı nasıl yapılır?',
    answer:
      'Uçuş öncesinde web sitemiz veya telefon hattımız üzerinden aracınızı rezerve edip uçuş bilgilerinizi paylaşabilirsiniz. Planlanan iniş saatine göre aracınız teslimata hazırlanır ve Manisa Şehzadeler veya Muradiye şubelerimize kolayca iade edilebilir.',
  },
  {
    question: 'Havalimanından alınan araç Manisa’da iade edilebilir mi?',
    answer:
      'Evet. Özellikle Manisa merkez veya Manisa Organize Sanayi Bölgesi (MOSB) ziyaretlerinde İzmir Havalimanı teslim / Manisa iade veya tersi yönlü planlamalar rezervasyon aşamasında koordine edilmektedir.',
  },
  {
    question: 'İzmir Havalimanı – Manisa arası ulaşım süresi ne kadardır?',
    answer:
      'İzmir Adnan Menderes Havalimanı ile Manisa şehir merkezi / Manisa OSB arası karayolu ile ortalama 45–60 dakika sürmektedir. Kendi kiralık aracınızla fabrika, toplantı veya otel lokasyonunuza aktarmasız ulaşabilirsiniz.',
  },
  {
    question: 'Kurumsal misafirler ve fabrika ziyaretleri için ön rezervasyon yapılabilir mi?',
    answer:
      'Evet. Manisa OSB şirketlerinin yurt içi ve yurt dışından gelen misafirleri veya yöneticileri için şirket adına faturalı araç teslimatı düzenlenebilmektedir.',
  },
];

export default function IzmirAirportManisaPage() {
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
      name: title,
      serviceType: 'Havalimanı Araç Teslimatı ve Araç Kiralama',
      provider: { '@id': absoluteUrl('/#isletme') },
      areaServed: [
        { '@type': 'Airport', name: 'İzmir Adnan Menderes Havalimanı', iataCode: 'ADB' },
        { '@type': 'City', name: 'Manisa' },
        { '@type': 'Place', name: 'Manisa Organize Sanayi Bölgesi' },
      ],
      description:
        'İzmir Adnan Menderes Havalimanı (ADB) inişli yolcular için Manisa merkez ve Manisa OSB bağlantılı araç kiralama ve teslimat hizmeti.',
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
            ADB Havalimanı — Manisa Hattı
          </span>
          <h1 className="mx-auto mt-4 max-w-4xl text-3xl font-black tracking-tight text-white sm:text-5xl">
            {title}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-gray-300 sm:text-lg">
            İzmir Adnan Menderes Havalimanı’na iniş yaptıktan sonra aktarma beklemeden Manisa merkez, Şehzadeler, Muradiye ve Manisa OSB’ye konforlu şekilde ulaşın.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/araclar"
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-primary-500 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-primary-600"
            >
              Müsait Araçları Görüntüle
            </Link>
            <a
              href={COMPANY_INFO.phones.mobile.href}
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/20 bg-white/10 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-white/20"
            >
              Hızlı Rezervasyon: {COMPANY_INFO.phones.mobile.display}
            </a>
          </div>
        </header>

        <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="space-y-3 rounded-3xl border border-[#E5E5E5] bg-white p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-500/10 text-primary-500">
              <Plane className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="text-lg font-black text-[#111111]">Ön Rezervasyonlu Teslimat</h2>
            <p className="text-sm leading-relaxed text-[#555555]">
              Uçuş numaranız ve iniş saatinize göre aracınız hazırlanır; havalimanından doğrudan Manisa rotanıza hareket edersiniz.
            </p>
          </div>

          <div className="space-y-3 rounded-3xl border border-[#E5E5E5] bg-white p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-500/10 text-primary-500">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="text-lg font-black text-[#111111]">Manisa’da İki İade Noktası</h2>
            <p className="text-sm leading-relaxed text-[#555555]">
              Seyahatinizin sonunda aracınızı Şehzadeler Merkez veya Manisa OSB’ye komşu Muradiye şubelerimize kolayca teslim edebilirsiniz.
            </p>
          </div>

          <div className="space-y-3 rounded-3xl border border-[#E5E5E5] bg-white p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-500/10 text-primary-500">
              <Clock className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="text-lg font-black text-[#111111]">45–60 Dakikada Manisa</h2>
            <p className="text-sm leading-relaxed text-[#555555]">
              İzmir çevre yolu ve Sabuncubeli tüneli üzerinden Manisa şehir merkezi ve OSB’ye kesintisiz, zaman kaybı olmadan ulaşım.
            </p>
          </div>
        </section>

        <section className="rounded-3xl border border-[#E5E5E5] bg-[#F5F5F5] p-6 sm:p-8">
          <h2 className="text-xl font-black text-[#111111] sm:text-2xl">Teslimat Sürecinde Sunulan Avantajlar</h2>
          <ul className="mt-4 grid grid-cols-1 gap-3 text-sm font-medium text-[#555555] md:grid-cols-2 sm:text-base">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-500" aria-hidden="true" />
              <span>KABİS kayıtlı ve %100 ticari rent a car kaskolu genç araç filosu.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-500" aria-hidden="true" />
              <span>Kurumsal şirket misafirleri için faturalı kiralama ve şeffaf koşullar.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-500" aria-hidden="true" />
              <span>Ekonomik Hatchback, konforlu Sedan ve geniş bagajlı SUV seçenekleri.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-500" aria-hidden="true" />
              <span>Yolculuk boyunca 7/24 telefon ve WhatsApp destek hattı.</span>
            </li>
          </ul>
        </section>

        <LandingFaqSection title="Havalimanı – Manisa Teslimatı Hakkında Sık Sorulanlar" faqs={faqs} />

        <LandingContactBanner
          title="İzmir Havalimanı inişli seyahatinizi planlayın"
          description="Müsait araçları inceleyip tarih seçebilir veya uçuş saatlerinizi ileterek havalimanı teslimatını doğrudan ekibimizle netleştirebilirsiniz."
        />
      </div>
    </Layout>
  );
}
