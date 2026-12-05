"use client";
import { useState, useEffect } from 'react';
import { BRANDS, type Brand } from '../../constants/brands';

export const BrandLogo = ({ name, url, className = "w-8 h-8", variant = "dark" }: { name: string, url?: Brand['logoUrl'], className?: string, variant?: "dark" | "light" }) => {
    const logoUrl = typeof url === 'string' ? url : url?.src;
    const [imageSrc, setImageSrc] = useState(logoUrl || null);
    const [hasError, setHasError] = useState(false);

    const getLocalLogo = (brandName: string) => {
        const brand = BRANDS.find(b => 
            b.name.toLowerCase() === brandName.toLowerCase() || 
            brandName.toLowerCase().includes(b.name.toLowerCase()) ||
            b.name.toLowerCase().includes(brandName.toLowerCase())
        );
        if (brand && brand.logoUrl) {
            return typeof brand.logoUrl === 'string' ? brand.logoUrl : brand.logoUrl.src;
        }
        return null;
    };

    useEffect(() => {
        if (logoUrl) {
            setImageSrc(logoUrl);
            setHasError(false);
        } else {
            const localLogo = getLocalLogo(name);
            if (localLogo) {
                setImageSrc(localLogo);
                setHasError(false);
            } else {
                setHasError(true);
            }
        }
    }, [logoUrl, name]);

    const handleError = () => {
        if (imageSrc === logoUrl && logoUrl) {
            const localLogo = getLocalLogo(name);
            if (localLogo) {
                setImageSrc(localLogo);
                setHasError(false);
            } else {
                setHasError(true);
            }
        } else {
            setHasError(true);
        }
    };

    if (hasError || !imageSrc) {
        const fallbackClasses = variant === "light"
            ? "bg-gray-100 text-gray-500 border-gray-200"
            : "bg-white/10 text-white border-white/10";
        return (
            <div className={`${className} rounded-full flex items-center justify-center text-[10px] font-bold uppercase flex-shrink-0 border ${fallbackClasses}`}>
                {name?.substring(0, 2)}
            </div>
        );
    }

    const imgClasses = variant === "light"
        ? "bg-gray-50 rounded-full p-0.5"
        : "bg-white/5 rounded-full p-0.5";

    return (
        <img
            src={imageSrc}
            alt={name}
            className={`${className} object-contain ${imgClasses}`}
            onError={handleError}
        />
    );
};
