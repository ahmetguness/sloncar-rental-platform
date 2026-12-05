import Link from 'next/link';
import { Building2, CheckCircle2, FileCheck2, Wrench } from 'lucide-react';
import { LandingContactBanner, LandingFaqSection } from '../../components/LandingBlocks';
import { Layout } from '../../components/layout/Layout';
import { COMPANY_INFO, type FaqItem } from '../../constants/company';
import { absoluteUrl, pageMetadata } from '../../utils/seo';

const path = '/manisa-osb-filo-kiralama';
const title = 'Manisa OSB Uzun Dönem Kurumsal Filo Kiralama';

export const metadata = pageMetadata(
  path,
  title,
  'Manisa Organize Sanayi Bölgesi (MOSB) firmalarına 12–36 ay sıfır kilometre uzun dönem filo kiralama. Bakım, sigorta, kasko ve ikame araç dahil çözümler Yaman Filo’da.',
);

const faqs: FaqItem[] = [
  {
    question: 'Manisa OSB firmaları için minimum filo kiralama süresi nedir?',
    answer:
      'Kurumsal uzun dönem filo kiralama anlaşmaları minimum 12 ay (12–36 ay) sözleşme süresi ile hazırlanır. Şirketinizin ihtiyacına göre filo adedi ve kilometre limiti esnek belirlenir.',
  },
  {
    question: 'Uzun dönem kiralamada araçlar sıfır kilometre mi teslim edilir?',
    answer:
      'Evet. Kurumsal talebe özel sözleşmelerde Renault, Fiat, Hyundai, Volkswagen, Ford, Peugeot, Citroën, Opel ve Togg gibi markalardan istenilen model ve renkte sıfır kilometre araçlar doğrudan bayiden anahtar teslim çıkarılır.',
  },
  {
    question: 'Banka teminat mektubu veya yüksek blokaj şartı zorunlu mu?',
    answer:
      'Şirketlerin kredi limitlerini kilitlemeyen esnek yaklaşımımızla, firma finansal yapısına göre DBS, banka teminat mektubu veya yüksek blokaj zorunluluğu olmadan hızlı sözleşme imkanı sunulmaktadır.',
  },
  {
    question: 'Bakım, kasko, lastik ve arıza ikame araç süreçleri dahil mi?',
    answer:
      'Evet. Periyodik bakım, zorunlu trafik sigortası, ticari rent a car kaskosu, lastik ve vergi yönetimi tek sözleşmede toplanır; kaza veya arıza durumunda kesintisiz ikame araç tahsisi yapılır.',
  },
];

export default function ManisaOsbFleetPage() {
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
      serviceType: 'Kurumsal Uzun Dönem Filo Kiralama',
      provider: { '@id': absoluteUrl('/#isletme') },
      areaServed: [
        { '@type': 'Place', name: 'Manisa Organize Sanayi Bölgesi (MOSB)' },
        { '@type': 'AdministrativeArea', name: 'Yunusemre' },
        { '@type': 'City', name: 'Manisa' },
      ],
      description:
        'Manisa OSB ve çevresindeki şirketlere 12–36 ay sıfır kilometre, bakım ve sigorta dahil anahtar teslim kurumsal filo kiralama.',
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
            MOSB &amp; Muradiye Şubesi
          </span>
          <h1 className="mx-auto mt-4 max-w-4xl text-3xl font-black tracking-tight text-white sm:text-5xl">
            {title}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-gray-300 sm:text-lg">
            Manisa Organize Sanayi Bölgesi ve Yunusemre Muradiye hattındaki işletmeler için 12–36 ay sıfır kilometre araç tedariki, esnek finansman ve tek fatura operasyonel filo yönetimi.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href={COMPANY_INFO.phones.landline.href}
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-primary-500 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-primary-600"
            >
              Kurumsal Teklif Al ({COMPANY_INFO.phones.landline.display})
            </a>
            <Link
              href="/hakkimizda"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/20 bg-white/10 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-white/20"
            >
              Kurumsal Yapımız
            </Link>
          </div>
        </header>

        <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="space-y-3 rounded-3xl border border-[#E5E5E5] bg-white p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-500/10 text-primary-500">
              <Building2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="text-lg font-black text-[#111111]">Sıfır Kilometre Tedarik</h2>
            <p className="text-sm leading-relaxed text-[#555555]">
              Renault, Fiat, Hyundai, Volkswagen, Ford, Peugeot, Citroën, Opel ve Togg markalarında firmanıza özel model ve renk seçenekleri doğrudan bayiden teslim edilir.
            </p>
          </div>

          <div className="space-y-3 rounded-3xl border border-[#E5E5E5] bg-white p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-500/10 text-primary-500">
              <FileCheck2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="text-lg font-black text-[#111111]">Esnek Finansman Yapısı</h2>
            <p className="text-sm leading-relaxed text-[#555555]">
              Kredi limitlerinizi kilitlemeden, şirket yapısına göre DBS veya ağır banka blokaj şartlarına takılmadan hızlı sözleşme onayı sağlanır.
            </p>
          </div>

          <div className="space-y-3 rounded-3xl border border-[#E5E5E5] bg-white p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-500/10 text-primary-500">
              <Wrench className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="text-lg font-black text-[#111111]">Tam Operasyonel Yönetim</h2>
            <p className="text-sm leading-relaxed text-[#555555]">
              Periyodik bakım, kasko, trafik sigortası, MTV, lastik yönetimi ve kaza/arıza durumunda hızlı ikame araç tek çatı altında yönetilir.
            </p>
          </div>
        </section>

        <section className="rounded-3xl border border-[#E5E5E5] bg-[#F5F5F5] p-6 sm:p-8">
          <h2 className="text-xl font-black text-[#111111] sm:text-2xl">
            Neden Manisa OSB Firmaları Yaman Filo’yu Tercih Ediyor?
          </h2>
          <ul className="mt-4 grid grid-cols-1 gap-3 text-sm font-medium text-[#555555] md:grid-cols-2 sm:text-base">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-500" aria-hidden="true" />
              <span>Manisa OSB ve CBÜ Kampüsü hattındaki Muradiye Mah. Yeşil Sk. No: 3 şubesiyle yerinde hızlı destek.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-500" aria-hidden="true" />
              <span>Manisa Ticaret ve Sanayi Odası (MTSO) üyeliği ve 2013’ten gelen kurumsal güven.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-500" aria-hidden="true" />
              <span>Kiralama faturalarının giderleştirilmesi ile bilanço ve vergi planlamasında avantaj.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-500" aria-hidden="true" />
              <span>7/24 kesintisiz yol yardım ve sigorta/asistans ikame araç altyapısı.</span>
            </li>
          </ul>
        </section>

        <LandingFaqSection title="Kurumsal Filo Kiralama Sıkça Sorulanlar" faqs={faqs} />

        <LandingContactBanner
          title="Şirketiniz için özel filo teklifi alın"
          description="Araç adedi, yıllık kilometre ve kullanım sürenizi paylaşın; Manisa OSB ve Şehzadeler ekiplerimiz aynı gün teklif hazırlasın."
          primaryHref="/giris?tip=kurumsal"
          primaryLabel="Kurumsal Üyelik / Giriş"
        />
      </div>
    </Layout>
  );
}
