"use client";
import Link from 'next/link';
import { Info, Target, Rocket, Shield, Users, Award, TrendingUp, Briefcase } from 'lucide-react';

export const About = () => {
    return (
        <div className="min-h-screen pt-24 pb-20 relative overflow-hidden font-sans selection:bg-primary-500/30">
            {/* Background Mesh Gradients */}
            <div className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-primary-500/5 rounded-full blur-[128px] animate-pulse pointer-events-none duration-[4000ms]" />
            <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-[128px] animate-pulse pointer-events-none delay-1000 duration-[5000ms]" />

            <div className="max-w-6xl mx-auto px-4 md:px-6 relative z-10">
                {/* Header Section */}
                <div className="text-center mb-16 md:mb-24 animate-fade-in-up">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F5F5F5] border border-[#E5E5E5] text-primary-500 text-sm font-bold mb-6">
                        <Info size={16} /> BİZİ TANIYIN
                    </div>
                    <h1 className="text-4xl md:text-7xl font-black text-[#111111] mb-6 tracking-tight drop-shadow-2xl">
                        Yaman<span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-neon-purple">Filo</span> Hikayesi
                    </h1>
                    <p className="text-[#777777] text-lg md:text-xl max-w-3xl mx-auto leading-relaxed font-medium">
                        Otomotiv ve araç kiralama sektöründe güvenin ve kalitenin adresi.
                    </p>
                </div>

                {/* Main Content: Hakkımızda */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24 items-center">
                    <div className="lg:col-span-12 space-y-8 animate-fade-in-up delay-100">
                        <div className="bg-[#F5F5F5] rounded-[2.5rem] border border-[#E5E5E5] p-8 md:p-12 shadow-2xl relative group overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/5 rounded-full blur-3xl -mr-32 -mt-32 transition-colors group-hover:bg-primary-500/10" />
                            
                            <h2 className="text-3xl md:text-4xl font-black text-[#111111] mb-8 flex items-center gap-4">
                                <span className="w-12 h-1 px-1 bg-primary-500 rounded-full" /> Hakkımızda
                            </h2>
                            
                            <div className="space-y-6 text-[#555555] text-lg leading-relaxed font-medium">
                                <p>
                                    2013 yılında ticari faaliyetlerine başlayan ve 2017 yılında kurumsal şirket yapısına kavuşan Yaman Filo, 13 yılı aşkın sektör deneyimi ve Manisa Ticaret ve Sanayi Odası (MTSO) üyeliği güvencesiyle Manisa ve İzmir bölgelerinde bireysel ve kurumsal mobilite çözümleri sunan köklü ve tescilli bir araç kiralama markasıdır. Manisa Şehzadeler Merkez Şubemiz (Arda Mah. 3202 Sk. No: 7/C), Manisa Organize Sanayi Bölgesi (MOSB) ve Celal Bayar Üniversitesi Kampüsü hattındaki Yunusemre Muradiye Şubemiz (Muradiye Mah. Yeşil Sk. No: 3) ve İzmir Adnan Menderes Havalimanı (ADB) teslimat ağımızla Ege Bölgesi&apos;nin en ulaşılabilir kiralama deneyimini sunuyoruz.
                                </p>
                                <p>
                                    Emniyet Genel Müdürlüğü KABİS (Kiralık Araç Bildirim Sistemi) entegrasyonuna sahip, %100 ticari rent a car kaskolu ve düzenli yetkili servis bakımlı genç filomuzla; Hatchback (HB), Sedan ve SUV segmentlerinde gizli ücret içermeyen şeffaf sözleşme anlayışıyla hizmet veriyoruz:
                                </p>
                                <ul className="list-disc space-y-4 pl-6 marker:text-primary-500">
                                    <li>
                                        <strong>Günlük ve Aylık Araç Kiralama (Hazır Stok Filo):</strong>{' '}
                                        Tamamı maksimum 3 yaşında, düşük kilometreli ve bakımlı mevcut stok filomuzdaki Hatchback, Sedan ve SUV araçlarımızla; günlük, haftalık ve aylık kiralama ihtiyaçlarınızda şehir içi, iş seyahati ve İzmir Havalimanı transferleri için hızlı teslimat çözümleri.
                                    </li>
                                    <li>
                                        <strong>Uzun Dönem Kurumsal Filo Kiralama (Minimum 12 Ay &amp; Esnek Finansman):</strong>{' '}
                                        Başta Manisa OSB firmaları olmak üzere şirketlerin talebine özel olarak minimum 12 ay (12–36 ay) sözleşme şartıyla, Renault, Fiat, Hyundai, Volkswagen (VW), Ford, Peugeot, Citroën, Opel ve Togg markalarından istenilen model ve renkte sıfır kilometre araçları doğrudan bayiden çıkararak anahtar teslim filo anlaşmaları sunuyoruz. Şirketlerin kredi limitlerini kilitlemeyen esnek yaklaşımımızla; firma yapısına göre DBS, banka teminat mektubu veya yüksek blokaj şartı zorunlu tutulmaksızın hızlı sözleşme imkanı sağlıyor; periyodik bakım, sigorta, kasko, lastik ve vergi yönetimini tek kalemde topluyoruz.
                                    </li>
                                    <li>
                                        <strong>Asistans ve İkame Araç Hizmetleri:</strong>{' '}
                                        Türkiye&apos;nin önde gelen sigorta ve asistans şirketlerinin resmi çözüm ortağı olarak, kaza ve arıza durumlarında sigortalılara kesintisiz, hızlı ve yüksek standartlarda ikame araç tahsisi.
                                    </li>
                                    <li>
                                        <strong>Yaman Plus İkinci El Güvencesi:</strong>{' '}
                                        T.C. Ticaret Bakanlığı İkinci El Motorlu Kara Taşıtı Ticareti Yetki Belgesi (Belge No: 4501778) güvencesiyle; filomuzdan çıkan, tüm servis geçmişi kayıtlı ve ekspertiz garantili araçların tek çatı altında Yaman Plus markasıyla güvenle yeni sahipleriyle buluşturulması.
                                    </li>
                                </ul>
                                <p>
                                    Türk Patent ve Marka Kurumu tarafından tescilli marka gücümüz, aktif iki şubemiz, yasal mevzuata tam uyumlu kurumsal yapımız ve 7/24 kesintisiz yol yardım desteğimizle Manisa ve İzmir&apos;de araç kiralama, filo yönetimi ve ikinci el otomotiv standartlarını belirlemeye devam ediyoruz.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Vision & Mission Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
                    {/* Vision */}
                    <div className="bg-[#111111] rounded-[2rem] p-8 md:p-12 text-white relative overflow-hidden group shadow-2xl hover:-translate-y-2 transition-all duration-500">
                        <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:scale-110 transition-transform duration-700">
                            <Target size={120} />
                        </div>
                        <div className="relative z-10">
                            <div className="w-14 h-14 rounded-2xl bg-primary-500 flex items-center justify-center mb-8 shadow-lg shadow-primary-500/20">
                                <Target size={28} />
                            </div>
                            <h2 className="text-3xl font-black mb-6 tracking-tight">Vizyonumuz</h2>
                            <p className="text-gray-400 text-lg leading-relaxed font-medium">
                                Otomotiv ve araç kiralama sektöründe güvenilirliği, kaliteli hizmet anlayışı ve güçlü marka yapısı ile tercih edilen; yenilikçi çözümleri ve sürdürülebilir büyüme yaklaşımıyla Manisa ve Türkiye genelinde sektörün öncü markalarından biri olmak.
                            </p>
                        </div>
                    </div>

                    {/* Mission */}
                    <div className="bg-white rounded-[2rem] border border-[#E5E5E5] p-8 md:p-12 text-[#111111] relative overflow-hidden group shadow-2xl hover:-translate-y-2 transition-all duration-500">
                        <div className="absolute top-0 right-0 p-12 opacity-5 group-hover:scale-110 transition-transform duration-700">
                            <Rocket size={120} />
                        </div>
                        <div className="relative z-10">
                            <div className="w-14 h-14 rounded-2xl bg-[#EEEEEE] flex items-center justify-center mb-8 border border-[#E5E5E5]">
                                <Rocket size={28} className="text-primary-500" />
                            </div>
                            <h2 className="text-3xl font-black mb-6 tracking-tight">Misyonumuz</h2>
                            <p className="text-[#777777] text-lg leading-relaxed font-medium">
                                Müşteri memnuniyetini her zaman ön planda tutarak; güvenilir, konforlu ve ekonomik araç kiralama ve filo çözümleri sunmak, modern araç filomuz ve profesyonel hizmet anlayışımız ile bireysel ve kurumsal müşterilerinin ihtiyaçlarına hızlı ve kaliteli çözümler üretmek.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Values Section */}
                <div className="mb-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-black text-[#111111] tracking-tight mb-4 uppercase">DEĞERLERİMİZ</h2>
                        <p className="text-[#777777] font-bold tracking-widest uppercase text-xs">Yaman Filo'yu Biz Yapan İlkeler</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            {
                                icon: <Shield size={24} />,
                                title: "Güvenilirlik",
                                desc: "Tüm hizmetlerimizde şeffaflık, dürüstlük ve güvenilirliği temel ilke olarak benimseriz. Müşterilerimizle uzun vadeli ve sağlam ilişkiler kurmayı hedefleriz."
                            },
                            {
                                icon: <Users size={24} />,
                                title: "Müşteri Memnuniyeti",
                                desc: "Müşterilerimizin ihtiyaçlarını doğru analiz ederek hızlı, kaliteli ve çözüm odaklı hizmet sunarız. Her zaman müşteri memnuniyetini ön planda tutarız."
                            },
                            {
                                icon: <Award size={24} />,
                                title: "Kaliteli Hizmet",
                                desc: "Modern ve bakımlı araç filomuz, deneyimli ekibimiz ve güçlü hizmet altyapımız ile kaliteli ve güvenli araç kiralama deneyimi sunarız."
                            },
                            {
                                icon: <TrendingUp size={24} />,
                                title: "Sürdürülebilir Büyüme",
                                desc: "Otomotiv ve araç kiralama sektöründeki gelişmeleri yakından takip ederek yenilikçi çözümler üretir ve markamızı sürdürülebilir şekilde büyütmeyi hedefleriz."
                            },
                            {
                                icon: <Briefcase size={24} />,
                                title: "Kurumsallık ve Profesyonellik",
                                desc: "Tüm faaliyetlerimizi kurumsal yönetim anlayışıyla yürütür, iş süreçlerimizde profesyonellik ve disiplin prensiplerine bağlı kalırız."
                            }
                        ].map((value, idx) => (
                            <div key={idx} className="bg-[#F5F5F5] border border-[#E5E5E5] p-10 rounded-[2.5rem] hover:bg-white hover:border-primary-500/30 transition-all duration-500 group shadow-sm hover:shadow-xl">
                                <div className="w-12 h-12 rounded-xl bg-white border border-[#E5E5E5] flex items-center justify-center mb-8 text-primary-500 group-hover:bg-primary-500 group-hover:text-white transition-all duration-500 shadow-sm">
                                    {value.icon}
                                </div>
                                <h3 className="text-xl font-black text-[#111111] mb-4 tracking-tight uppercase">{value.title}</h3>
                                <p className="text-[#777777] text-sm leading-relaxed font-medium">{value.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Internal Links Section */}
                <div className="mt-16 pt-12 border-t border-[#E5E5E5]">
                    <h2 className="text-xl font-black text-[#111111] mb-6 uppercase tracking-tight">Keşfetmeye Devam Edin</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <Link href="/araclar" className="group p-6 rounded-2xl bg-[#F5F5F5] border border-[#E5E5E5] hover:border-primary-500/30 transition-all">
                            <h3 className="font-bold text-[#111111] group-hover:text-primary-500 transition-colors">Kiralık Araçlar</h3>
                            <p className="text-sm text-[#777777] mt-1">Günlük ve uzun dönem araç kiralama seçenekleri</p>
                        </Link>
                        <Link href="/ikinci-el" className="group p-6 rounded-2xl bg-[#F5F5F5] border border-[#E5E5E5] hover:border-primary-500/30 transition-all">
                            <h3 className="font-bold text-[#111111] group-hover:text-primary-500 transition-colors">2. El Araçlar</h3>
                            <p className="text-sm text-[#777777] mt-1">Ekspertiz garantili satılık ikinci el araçlar</p>
                        </Link>
                        <Link href="/bayilik" className="group p-6 rounded-2xl bg-[#F5F5F5] border border-[#E5E5E5] hover:border-primary-500/30 transition-all">
                            <h3 className="font-bold text-[#111111] group-hover:text-primary-500 transition-colors">Bayilik Başvurusu</h3>
                            <p className="text-sm text-[#777777] mt-1">Yaman Filo franchise fırsatını değerlendirin</p>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};
