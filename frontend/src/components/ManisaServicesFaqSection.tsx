import Link from 'next/link';
import { ArrowRight, Building2, Car, ChevronDown, Plane } from 'lucide-react';
import { HOME_FAQS } from '../constants/company';

const serviceHighlights = [
  {
    href: '/manisa-gunluk-arac-kiralama',
    icon: Car,
    title: 'Manisa Günlük & Aylık Kiralama',
    description:
      'Şehzadeler ve Yunusemre’de maksimum 3 yaşında Hatchback, Sedan ve SUV modellerle şeffaf günlük kiralama.',
    cta: 'Koşulları İncele',
  },
  {
    href: '/manisa-osb-filo-kiralama',
    icon: Building2,
    title: 'Manisa OSB Kurumsal Filo',
    description:
      'MOSB ve Muradiye hattındaki işletmelere 12–36 ay sıfır kilometre, bakım ve sigorta dahil anahtar teslim filo.',
    cta: 'Filo Çözümleri',
  },
  {
    href: '/izmir-havalimanindan-manisaya-arac-kiralama',
    icon: Plane,
    title: 'İzmir Havalimanı (ADB) Teslimat',
    description:
      'İzmir Adnan Menderes Havalimanı inişli iş ve şehir seyahatleriniz için ön rezervasyonlu Manisa araç teslimatı.',
    cta: 'Detayları Gör',
  },
] as const;

export function ManisaServicesFaqSection() {
  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 sm:space-y-20 sm:px-6 lg:px-8">
      <section aria-labelledby="manisa-hizmetler-baslik" className="rounded-3xl border border-[#E5E5E5] bg-[#F5F5F5] px-4 py-8 sm:p-8 lg:p-12">
        <header className="mx-auto max-w-3xl text-center">
          <h2 id="manisa-hizmetler-baslik" className="text-balance text-2xl font-black leading-tight tracking-tight text-[#111111] sm:text-3xl lg:text-4xl">
            Manisa ve İzmir Çevresinde <span className="text-primary-500">Yaman Filo</span> Güvencesi
          </h2>
          <div aria-hidden="true" className="mx-auto mt-4 h-1 w-12 rounded-full bg-primary-500" />
          <p className="mt-4 text-pretty text-sm font-medium leading-relaxed text-[#555555] sm:text-base">
            2013 yılından bu yana Manisa Ticaret ve Sanayi Odası (MTSO) üyesi olarak; Şehzadeler Merkez ve Yunusemre Muradiye (Manisa OSB) şubelerimizle bireysel ve kurumsal araç kiralama hizmeti sunuyoruz. Tüm filomuz KABİS entegrasyonlu, %100 ticari rent a car kaskolu ve yetkili servis bakımlıdır.
          </p>
        </header>

        <div className="mt-7 grid gap-4 sm:mt-9 sm:grid-cols-12 lg:gap-6">
          {serviceHighlights.map(({ href, icon: Icon, title, description, cta }) => (
            <Link
              key={href}
              href={href}
              className="group flex min-w-0 flex-col items-center rounded-2xl border border-[#E5E5E5] bg-white p-5 text-center shadow-sm transition-colors hover:border-primary-500/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 sm:col-span-6 sm:p-6 sm:max-lg:last:col-start-4 lg:col-span-4"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary-500/10 text-primary-600 transition-colors group-hover:bg-primary-500 group-hover:text-white">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-balance text-lg font-black leading-snug tracking-tight text-[#111111]">{title}</h3>
              <p className="mt-2 grow text-pretty text-sm leading-relaxed text-[#555555]">{description}</p>
              <span className="mt-5 inline-flex w-full items-center justify-center gap-2 border-t border-[#E5E5E5] pt-4 text-sm font-bold text-primary-600">
                {cta}
                <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="manisa-sss-baslik" className="mx-auto max-w-3xl">
        <header className="mb-6 text-center sm:mb-8">
          <h2 id="manisa-sss-baslik" className="text-balance text-2xl font-black leading-tight tracking-tight text-[#111111] sm:text-3xl lg:text-4xl">
            Sıkça Sorulan <span className="text-primary-500">Sorular</span>
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-pretty text-sm font-medium leading-relaxed text-[#555555] sm:text-base">
            Manisa araç kiralama şartları, şubeler ve kurumsal filo süreçleri hakkında merak edilenler.
          </p>
        </header>

        <div className="divide-y divide-[#E5E5E5] overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white">
          {HOME_FAQS.map(({ question, answer }) => (
            <details key={question} className="group open:bg-[#FAFAFA]">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 text-sm font-bold leading-snug text-[#111111] transition-colors hover:bg-[#F5F5F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-500 sm:px-6 sm:text-base [&::-webkit-details-marker]:hidden">
                <span>{question}</span>
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary-500/10 text-primary-600 group-open:bg-primary-500 group-open:text-white">
                  <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden="true" />
                </span>
              </summary>
              <p className="px-4 pb-4 pr-14 text-sm font-medium leading-relaxed text-[#555555] sm:px-6 sm:pb-5 sm:pr-16">
                {answer}
              </p>
            </details>
          ))}
        </div>
        <div className="mt-5 text-center">
          <Link href="/hakkimizda" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-3 text-sm font-bold text-primary-600 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500">
            Yaman Filo hakkında tüm detaylar <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
