import Link from 'next/link';
import { ChevronDown, Phone } from 'lucide-react';
import { COMPANY_INFO, type FaqItem } from '../constants/company';

export function LandingFaqSection({
  title,
  faqs,
}: {
  title: string;
  faqs: FaqItem[];
}) {
  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-black tracking-tight text-[#111111] sm:text-3xl">{title}</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="group rounded-2xl border border-[#E5E5E5] bg-white p-5 transition-colors open:border-primary-500/30"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-[#111111] sm:text-base [&::-webkit-details-marker]:hidden">
              <span>{faq.question}</span>
              <ChevronDown
                className="h-4 w-4 shrink-0 text-primary-500 transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <p className="mt-3 text-sm font-medium leading-relaxed text-[#555555]">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function LandingContactBanner({
  title,
  description,
  primaryHref = '/araclar',
  primaryLabel = 'Kiralık Araçları İncele',
}: {
  title: string;
  description: string;
  primaryHref?: string;
  primaryLabel?: string;
}) {
  return (
    <section className="rounded-3xl border border-[#E5E5E5] bg-[#F5F5F5] p-6 sm:p-10">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
        <div className="max-w-2xl space-y-2">
          <h2 className="text-xl font-black tracking-tight text-[#111111] sm:text-2xl">{title}</h2>
          <p className="text-sm font-medium leading-relaxed text-[#555555] sm:text-base">{description}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href={primaryHref}
            className="inline-flex min-h-12 items-center justify-center rounded-xl bg-primary-500 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-primary-600"
          >
            {primaryLabel}
          </Link>
          <a
            href={COMPANY_INFO.phones.landline.href}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#E5E5E5] bg-white px-5 py-3 text-sm font-bold text-[#111111] transition-colors hover:border-primary-500/40"
          >
            <Phone className="h-4 w-4 text-primary-500" aria-hidden="true" />
            {COMPANY_INFO.phones.landline.display}
          </a>
        </div>
      </div>
    </section>
  );
}
