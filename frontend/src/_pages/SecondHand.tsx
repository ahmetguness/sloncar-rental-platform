"use client";
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { carService, brandService, logApiWarning } from '../services/api';
import type { Car } from '../services/types';
import type { getPublicCarsPage } from '../services/publicCars';
import { SaleCarCard } from '../components/SaleCarCard';
import { Button } from '../components/ui/Button';
import { Loader2, Plus, Minus, Tag, ShieldCheck } from 'lucide-react';

type Props = { initialFleet?: Awaited<ReturnType<typeof getPublicCarsPage>> };

export const SecondHand = ({ initialFleet }: Props) => {
    const [cars, setCars] = useState<Car[]>(initialFleet?.cars ?? []);
    const [brands, setBrands] = useState<Awaited<ReturnType<typeof brandService.getAll>>>([]);
    const [loading, setLoading] = useState(!initialFleet);
    const [page, setPage] = useState(1);
    const [pagination, setPagination] = useState(initialFleet?.pagination ?? { total: 0, totalPages: 1 });

    const fetchCars = async (pageToFetch = 1, append = false) => {
        setLoading(true);
        try {
            const queryParams = {
                limit: 12,
                page: pageToFetch,
                type: 'SALE'
            };

            const response = await carService.getAll(queryParams);

            if (append) {
                setCars(prev => [...prev, ...response.data]);
            } else {
                setCars(response.data);
            }

            setPagination(response.pagination);
            setPage(pageToFetch);

        } catch (error) {
            logApiWarning('Failed to fetch cars', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchBrands = async () => {
        try {
            const data = await brandService.getAll();
            setBrands(data);
        } catch (error) {
            logApiWarning('Failed to fetch brands', error);
        }
    };

    useEffect(() => {
        if (!initialFleet) void fetchCars(1, false);
        fetchBrands();
    }, []);

    return (
        <div className="space-y-12 pb-20 min-h-screen">
            {/* Hero Section: Luxury Sales Edition */}
            <section className="relative min-h-[500px] flex items-center justify-center text-center px-4 overflow-hidden -mt-[88px] pt-[120px]">
                {/* Background Watermark */}
                <div className="absolute bottom-[10%] left-0 w-full flex justify-center pointer-events-none z-0 opacity-[0.05]" aria-hidden="true">
                    <span className="text-[20vw] font-black text-white tracking-tighter leading-none select-none uppercase">
                        İKİNCİ EL
                    </span>
                </div>

                <div className="absolute inset-0 z-0">
                    <Image
                        src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
                        alt="Yaman Filo 2. El Araç Showroom Manisa"
                        fill
                        className="object-cover opacity-40 grayscale"
                        priority
                        sizes="100vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-white/90 to-transparent" />
                </div>

                <div className="relative z-10 max-w-5xl mx-auto space-y-8">
                    <div className="animate-fade-in-up">
                        <span className="inline-block py-1.5 px-4 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-500 text-xs font-black tracking-[0.3em] uppercase">
                            ÖZEL SEÇİM
                        </span>
                    </div>
                    <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-[#111111] tracking-tighter leading-none animate-fade-in-up delay-100">
                        HAYALİNDEKİ ARACA <br />
                        <span className="text-primary-500">GÜVENLE</span> SAHİP OL
                    </h1>
                    <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed font-medium animate-fade-in-up delay-200">
                        Ekspertiz garantili ve size özel ödeme seçenekleriyle, Yaman Filo güvencesi altındaki ikinci el lüks araçlarımız yeni sahiplerini bekliyor.
                    </p>
                </div>
            </section>

            {/* Car Grid Section */}
            <section
                id="fleet"
                className="container mx-auto px-4 sm:px-6 pt-12 scroll-mt-24 relative"
            >
                <div className="absolute top-1/2 left-0 w-64 h-64 md:w-[500px] md:h-[500px] bg-primary-500/5 rounded-full blur-[120px] -z-10 mix-blend-screen pointer-events-none" />

                <div className="flex items-center justify-between mb-12">
                    <div className="space-y-2">
                        <h2 className="text-3xl font-black text-[#111111] tracking-tight uppercase italic">
                            Satılık <span className="text-primary-500">Araçlar</span>
                        </h2>
                        <div className="h-1 w-24 bg-primary-500 rounded-full" />
                    </div>
                    <div className="hidden md:flex items-center gap-3 text-[10px] font-black text-gray-500 tracking-widest uppercase bg-[#F5F5F5] px-4 py-2 rounded-xl border border-[#E5E5E5]">
                        <ShieldCheck className="w-4 h-4 text-primary-500" />
                        Ekspertiz Garantili
                    </div>
                </div>

                {loading && cars.length === 0 ? (
                    <div className="flex justify-center items-center py-32">
                        <Loader2 className="w-12 h-12 animate-spin text-primary-500" />
                    </div>
                ) : cars.length === 0 ? (
                    <div className="text-center py-32 bg-[#F5F5F5] rounded-[40px] border border-[#E5E5E5] shadow-2xl">
                        <div className="bg-primary-500/10 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 border border-primary-500/20 shadow-inner">
                            <Tag className="w-10 h-10 text-primary-500" />
                        </div>
                        <h3 className="text-2xl font-black text-[#111111] mb-3 uppercase tracking-tight">Portföy Güncelleniyor</h3>
                        <p className="text-gray-500 max-w-sm mx-auto font-medium">Şu an kriterlerinize uygun satılık araç bulunmamaktadır. Yeni araçlar için takipte kalın.</p>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-8">
                            {cars.map(car => (
                                <SaleCarCard
                                    key={car.id}
                                    car={car}
                                />
                            ))}
                        </div>

                        {(page < pagination.totalPages || page > 1) && (
                            <div className="mt-20 flex justify-center gap-6">
                                {page > 1 && (
                                    <Button
                                        onClick={() => {
                                            if (!initialFleet) void fetchCars(1, false);
                                            document.getElementById('fleet')?.scrollIntoView({ behavior: 'smooth' });
                                        }}
                                        disabled={loading}
                                        className="bg-transparent border-2 border-primary-500/20 text-gray-400 hover:text-white hover:border-primary-500 px-10 py-4 rounded-2xl font-black text-xs tracking-[0.2em] transition-all flex items-center gap-3"
                                    >
                                        <Minus className="w-5 h-5" />
                                        DAHA AZ GÖSTER
                                    </Button>
                                )}

                                {page < pagination.totalPages && (
                                    <Button
                                        onClick={() => fetchCars(page + 1, true)}
                                        disabled={loading}
                                        className="bg-primary-500 text-white shadow-[0_10px_30px_rgba(204,31,38,0.3)] hover:shadow-[0_15px_50px_rgba(204,31,38,0.5)] px-10 py-4 rounded-2xl font-black text-xs tracking-[0.2em] transition-all flex items-center gap-3"
                                    >
                                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Plus className="w-5 h-5" />}
                                        DAHA FAZLA GÖSTER
                                    </Button>
                                )}
                            </div>
                        )}
                    </>
                )}
            </section>
        </div>
    );
};
