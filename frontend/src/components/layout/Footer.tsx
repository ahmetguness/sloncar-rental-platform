"use client";
import Link from 'next/link';
import { Phone, MapPin, Instagram, Facebook, Mail } from 'lucide-react';
import logo from '../../assets/logo/logo.jpg';
import { useAppSelector } from '../../store/hooks';

export const Footer = () => {
    const { data: settingsData } = useAppSelector((state) => state.settings);
    const franchiseEnabled = settingsData.franchiseEnabled !== 'false';

    return (
        <footer className="bg-[#222222] border-t border-[#333333] text-gray-500 py-12 sm:py-20 relative overflow-hidden font-sans">
            <div className="container mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 sm:gap-16 lg:gap-8 relative z-10">

                {/* Brand Identity Section */}
                <div className="col-span-1 lg:col-span-4 space-y-8">
                    <Link href="/" className="flex items-center gap-3 text-white font-black text-2xl group w-fit tracking-tight">
                        <div className="relative">
                            <img src={logo.src} alt="Yaman Filo" className="w-11 h-11 rounded-xl object-cover ring-2 ring-primary-500/20 group-hover:ring-primary-500/60 transition-all duration-300 shadow-lg" />
                            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-primary-500 rounded-md flex items-center justify-center shadow-sm">
                                <span className="text-white text-[6px] font-black">YF</span>
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <span className="font-black text-xl tracking-tight text-white uppercase leading-none">YAMAN<span className="text-primary-500"> FİLO</span></span>
                            <span className="text-[9px] font-bold text-white/40 tracking-[0.25em] uppercase leading-none mt-0.5">OTOMOTİV</span>
                        </div>
                    </Link>
                    <p className="text-[#AAAAAA] leading-relaxed font-medium text-base max-w-sm">
                        Yaman Filo ile Manisa araç kiralama hizmetlerinde güvenilir ve profesyonel çözümler.
                    </p>

                    <div className="flex gap-4">
                        {[
                            { icon: Instagram, label: "Yaman Filo Instagram", href: "https://www.instagram.com/yamanfilotr" },
                            { icon: Facebook, label: "Yaman Filo Facebook", href: "https://www.facebook.com/yamanfilo" },
                        ].map((social, idx) => (
                            <a key={idx} href={social.href} aria-label={social.label} target="_blank" rel="noopener noreferrer" className="p-3 bg-white/[0.08] rounded-xl hover:bg-primary-500 text-gray-400 hover:text-white transition-all border border-white/10 group">
                                <social.icon className="w-5 h-5 transition-transform group-hover:scale-110" />
                            </a>
                        ))}
                    </div>
                </div>

                {/* Navigation Sections */}
                <div className="col-span-1 lg:col-span-2 lg:pl-10">
                    <h4 className="text-white font-black uppercase tracking-widest text-[10px] mb-8 flex items-center gap-2">
                        <span className="w-4 h-px bg-primary-500" /> KURUMSAL
                    </h4>
                    <ul className="space-y-4">
                        {[
                            { label: 'Araç Filosu', to: '/araclar' },
                            ...(franchiseEnabled ? [{ label: 'Bayilik', to: '/bayilik' }] : []),
                            { label: 'Hakkımızda', to: '/hakkimizda' },
                        ].map((link, idx) => (
                            <li key={idx}>
                                <Link href={link.to} className="text-[#AAAAAA] hover:text-white transition-all text-sm font-bold flex items-center gap-2 group">
                                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500/0 group-hover:bg-primary-500 transition-all" />
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Legal & Trust Info */}
                <div id="iletisim" className="col-span-1 lg:col-span-3">
                    <h4 className="text-white font-black uppercase tracking-widest text-[10px] mb-8 flex items-center gap-2">
                        <span className="w-4 h-px bg-primary-500" /> İLETİŞİM
                    </h4>
                    <ul className="space-y-6">
                        <li className="flex items-start gap-4">
                            <div className="p-2.5 rounded-xl bg-white/[0.08] border border-white/10">
                                <MapPin className="w-4 h-4 text-primary-500" />
                            </div>
                            <div>
                                <span className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-1">Genel Merkez</span>
                                <span className="text-gray-300 text-sm font-medium leading-relaxed">Arda Mah. 3202 Sk. 7/C<br />Şehzadeler, Manisa</span>
                            </div>
                        </li>
                        <li className="flex items-start gap-4">
                            <div className="p-2.5 rounded-xl bg-white/[0.08] border border-white/10">
                                <Phone className="w-4 h-4 text-primary-500" />
                            </div>
                            <div>
                                <span className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-1">Destek Hattı</span>
                                <a href="tel:02362573232" className="text-white hover:text-primary-400 transition-colors text-lg font-black tracking-tight">0236 257 32 32</a>
                                <br />
                                <a href="tel:05462392626" className="text-white hover:text-primary-400 transition-colors text-lg font-black tracking-tight">0546 239 26 26</a>
                            </div>
                        </li>
                        <li className="flex items-start gap-4">
                            <div className="p-2.5 rounded-xl bg-white/[0.08] border border-white/10">
                                <Mail className="w-4 h-4 text-primary-500" />
                            </div>
                            <div>
                                <span className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-1">E-posta</span>
                                <a href="mailto:info@yamanfilo.com" className="text-white hover:text-primary-400 transition-colors text-sm font-bold">info@yamanfilo.com</a>
                            </div>
                        </li>
                    </ul>
                </div>

                {/* Cinematic Google Map integration */}
                <div className="col-span-1 lg:col-span-3">
                    <h4 className="text-white font-black uppercase tracking-widest text-[10px] mb-8 flex items-center gap-2">
                        <span className="w-4 h-px bg-primary-500" /> KONUM
                    </h4>
                    <div className="aspect-video lg:aspect-square rounded-3xl overflow-hidden border border-white/5 shadow-2xl relative group bg-[#222222]">
                        <iframe
                            title="Yaman Filo Şehzadeler ofisinin haritası"
                            loading="lazy"
                            width="100%"
                            height="100%"
                            frameBorder="0"
                            scrolling="no"
                            src="https://maps.google.com/maps?q=Arda+Mahallesi+3202+Sokak+7%2FC+Şehzadeler%2C+Manisa&t=&z=15&ie=UTF8&iwloc=&output=embed"
                            className="w-full h-full opacity-40 grayscale contrast-[1.1] brightness-[0.8] transition-all duration-1000 group-hover:opacity-80 group-hover:grayscale-0"
                            style={{ filter: 'invert(100%) hue-rotate(180deg) brightness(0.8) contrast(1.1)' }}
                        ></iframe>
                    </div>
                </div>
            </div>

            {/* Compliance Strip */}
            <div className="container mx-auto px-4 sm:px-6 mt-12 sm:mt-20 pt-8 sm:pt-10 border-t border-white/10">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6 sm:gap-8 text-center md:text-left">
                    <div className="flex flex-wrap justify-center md:justify-start gap-x-4 sm:gap-x-8 gap-y-3 sm:gap-y-4 text-[9px] sm:text-[10px] font-black text-gray-500 uppercase tracking-[0.15em] sm:tracking-[0.2em]">
                        <span>Vergi No: 934 049 6595</span>
                        <span>MERSİS No: 0934049659500001</span>
                        <Link href="/sozlesmeler/kvkk" className="hover:text-white transition-colors cursor-pointer">
                            Yönetmelik Uyumluluğu: KVKK 6698
                        </Link>
                    </div>
                    <p className="text-[11px] font-bold text-gray-500 tracking-tight group">
                        &copy; {new Date().getFullYear()} Yaman Filo. Seçkin yaşam tarzları için tasarlandı.
                        <Link href="/admin/login" className="ml-4 opacity-5 group-hover:opacity-50 transition-opacity hover:text-white">Admin</Link>
                    </p>
                </div>
            </div>
        </footer>
    );
};
