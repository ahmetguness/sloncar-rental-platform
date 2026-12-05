"use client";
import Link from 'next/link';
import { Phone, MapPin, Instagram, Facebook, Mail } from 'lucide-react';
import logo from '../../assets/logo/logo.jpg';
import { useAppSelector } from '../../store/hooks';

export const Footer = () => {
    const { data: settingsData } = useAppSelector((state) => state.settings);
    const franchiseEnabled = settingsData.franchiseEnabled !== 'false';

    return (
        <footer className="bg-[#222222] border-t border-[#333333] text-gray-400 py-10 sm:py-14 font-sans">
            <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 sm:grid-cols-2 sm:gap-x-10 sm:px-6 lg:grid-cols-[1.1fr_0.85fr_1.1fr_1.15fr] lg:gap-7 lg:px-8">

                {/* Brand Identity Section */}
                <div className="flex min-w-0 flex-col items-center gap-4 text-center sm:items-start sm:text-left">
                    <Link href="/" className="flex items-center gap-3 w-fit rounded-lg text-left font-black tracking-tight text-white group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500">
                        <img src={logo.src} alt="" className="size-11 shrink-0 rounded-xl object-cover ring-1 ring-white/20" />
                        <div className="flex flex-col">
                            <span className="font-black text-xl tracking-tight text-white uppercase leading-none">YAMAN<span className="text-primary-500"> FİLO</span></span>
                            <span className="mt-1 text-[10px] font-bold uppercase leading-none tracking-[0.2em] text-gray-400">OTOMOTİV</span>
                        </div>
                    </Link>
                    <p className="max-w-xs text-sm font-medium leading-relaxed text-gray-300">
                        Yaman Filo ile Manisa araç kiralama hizmetlerinde güvenilir ve profesyonel çözümler.
                    </p>

                    <div className="flex gap-2.5">
                        {[
                            { icon: Instagram, label: "Yaman Filo Instagram", href: "https://www.instagram.com/yamanfilotr" },
                            { icon: Facebook, label: "Yaman Filo Facebook", href: "https://www.facebook.com/yamanfilo" },
                        ].map((social, idx) => (
                            <a key={idx} href={social.href} aria-label={social.label} target="_blank" rel="noopener noreferrer" className="grid size-11 place-items-center rounded-xl border border-white/10 bg-white/[0.08] text-gray-300 transition-colors hover:bg-primary-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500">
                                <social.icon className="size-5" aria-hidden="true" />
                            </a>
                        ))}
                    </div>
                </div>

                {/* Navigation Sections */}
                <div className="min-w-0 text-center sm:text-left">
                    <h4 className="mb-4 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest text-white sm:justify-start">
                        <span className="w-4 h-px bg-primary-500" /> KURUMSAL
                    </h4>
                    <ul className="mx-auto grid max-w-sm grid-cols-2 gap-x-3 gap-y-1 sm:mx-0 lg:grid-cols-1">
                        {[
                            { label: 'Araç Filosu', to: '/araclar' },
                            { label: 'Günlük Kiralama', to: '/manisa-gunluk-arac-kiralama' },
                            { label: 'Manisa OSB Filo', to: '/manisa-osb-filo-kiralama' },
                            { label: 'İzmir Havalimanı', to: '/izmir-havalimanindan-manisaya-arac-kiralama' },
                            ...(franchiseEnabled ? [{ label: 'Bayilik', to: '/bayilik' }] : []),
                            { label: 'Hakkımızda', to: '/hakkimizda' },
                        ].map((link, idx) => (
                            <li key={idx}>
                                <Link href={link.to} className="inline-flex min-h-9 items-center rounded-md text-sm font-medium text-gray-300 transition-colors hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500">
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Legal & Trust Info */}
                <div id="iletisim" className="min-w-0 text-center sm:text-left">
                    <h4 className="mb-4 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest text-white sm:justify-start">
                        <span className="w-4 h-px bg-primary-500" /> İLETİŞİM
                    </h4>
                    <ul className="mx-auto w-fit max-w-full space-y-4 text-left sm:mx-0">
                        <li className="flex items-start gap-3">
                            <div className="grid size-9 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.08]">
                                <MapPin className="w-4 h-4 text-primary-500" />
                            </div>
                            <div className="space-y-3">
                                <div>
                                    <span className="block mb-1 text-xs font-semibold text-gray-300">Şehzadeler Merkez</span>
                                    <span className="text-gray-300 text-sm font-medium leading-relaxed">Arda Mah. 3202 Sk. No: 7/C<br />Şehzadeler, Manisa</span>
                                </div>
                                <div>
                                    <span className="block mb-1 text-xs font-semibold text-gray-300">Muradiye Şube (OSB)</span>
                                    <span className="text-gray-300 text-sm font-medium leading-relaxed">Muradiye Mah. Yeşil Sk. No: 3<br />Yunusemre, Manisa</span>
                                </div>
                            </div>
                        </li>
                        <li className="flex items-start gap-3">
                            <div className="grid size-9 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.08]">
                                <Phone className="w-4 h-4 text-primary-500" />
                            </div>
                            <div>
                                <span className="block mb-1 text-xs font-semibold text-gray-300">Destek Hattı</span>
                                <a href="tel:02362573232" className="text-white hover:text-primary-400 transition-colors text-base font-bold tracking-tight">0236 257 32 32</a>
                                <br />
                                <a href="tel:05462392626" className="text-white hover:text-primary-400 transition-colors text-base font-bold tracking-tight">0546 239 26 26</a>
                            </div>
                        </li>
                        <li className="flex items-start gap-3">
                            <div className="grid size-9 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.08]">
                                <Mail className="w-4 h-4 text-primary-500" />
                            </div>
                            <div>
                                <span className="block mb-1 text-xs font-semibold text-gray-300">E-posta</span>
                                <a href="mailto:info@yamanfilo.com" className="text-white hover:text-primary-400 transition-colors text-sm font-bold [overflow-wrap:anywhere]">info@yamanfilo.com</a>
                            </div>
                        </li>
                    </ul>
                </div>

                {/* Cinematic Google Map integration */}
                <div className="flex min-w-0 flex-col text-center sm:text-left">
                    <h4 className="mb-4 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest text-white sm:justify-start">
                        <span className="w-4 h-px bg-primary-500" /> KONUM
                    </h4>
                    <div className="relative h-52 w-full overflow-hidden rounded-2xl border border-white/15 bg-white/5 sm:h-56">
                        <iframe
                            title="Yaman Filo Şehzadeler ofisinin haritası"
                            loading="lazy"
                            width="100%"
                            height="100%"
                            frameBorder="0"
                            scrolling="no"
                            src="https://maps.google.com/maps?q=Arda+Mahallesi+3202+Sokak+7%2FC+Şehzadeler%2C+Manisa&t=&z=15&ie=UTF8&iwloc=&output=embed"
                            className="block h-full w-full border-0"
                        ></iframe>
                    </div>
                    <a
                        href="https://maps.google.com/maps?q=Arda+Mahallesi+3202+Sokak+7%2FC+%C5%9Eehzadeler%2C+Manisa"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex min-h-10 items-center justify-center gap-2 self-center rounded-md text-sm font-medium text-gray-300 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 sm:self-start"
                    >
                        <MapPin className="size-4 text-primary-500" aria-hidden="true" />
                        Haritada Aç
                    </a>
                </div>
            </div>

            {/* Compliance Strip */}
            <div className="mx-auto mt-8 max-w-7xl px-4 sm:mt-10 sm:px-6 lg:px-8">
                <div className="flex flex-col items-center gap-3 border-t border-white/10 pt-5 text-center lg:flex-row lg:justify-between lg:text-left">
                    <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs text-gray-400 lg:justify-start">
                        <span>Vergi No: 934 049 6595</span>
                        <span>MERSİS No: 0934049659500001</span>
                        <Link href="/sozlesmeler/kvkk" className="hover:text-white transition-colors cursor-pointer">
                            Yönetmelik Uyumluluğu: KVKK 6698
                        </Link>
                    </div>
                    <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-gray-400 lg:justify-end">
                        <span>&copy; {new Date().getFullYear()} Yaman Filo. Seçkin yaşam tarzları için tasarlandı.</span>
                        <Link href="/admin/login" className="rounded px-1 py-1 underline underline-offset-2 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500">Admin</Link>
                    </p>
                </div>
            </div>
        </footer>
    );
};
