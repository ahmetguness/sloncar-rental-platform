"use client";
import { useEffect, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { useAppSelector } from '../store/hooks';
import type { UserRole } from '../services/types';

interface ProtectedRouteProps {
    allowedRoles?: UserRole[];
    children: ReactNode;
}

export const ProtectedRoute = ({ allowedRoles, children }: ProtectedRouteProps) => {
    const router = useRouter();
    const { isAuthenticated, user } = useAppSelector(state => state.auth);
    const redirectTo = !isAuthenticated
        ? '/admin/login'
        : allowedRoles && user && !allowedRoles.includes(user.role) ? '/' : null;

    useEffect(() => {
        if (redirectTo) router.replace(redirectTo);
    }, [redirectTo, router]);

    return redirectTo ? null : <>{children}</>;
};
