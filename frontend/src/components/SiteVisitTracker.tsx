"use client";

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { recordSiteVisit } from '../services/api';

const sessionKey = 'yaman-site-visit';
let sessionId: string | undefined;
let recording: Promise<void> | undefined;

export function SiteVisitTracker() {
    const pathname = usePathname();

    useEffect(() => {
        if (!pathname || pathname === '/admin' || pathname.startsWith('/admin/') || recording) return;

        try {
            if (sessionStorage.getItem(sessionKey) === 'recorded') return;
            sessionId ??= sessionStorage.getItem(sessionKey) ?? undefined;
        } catch {
            // Still count once in this page when storage is unavailable.
        }

        if (!sessionId && typeof globalThis.crypto?.randomUUID !== 'function') return;
        sessionId ??= globalThis.crypto.randomUUID();
        try {
            sessionStorage.setItem(sessionKey, sessionId);
        } catch {
            // The in-memory session ID still deduplicates retries.
        }

        recording = recordSiteVisit(sessionId).then(() => {
            try {
                sessionStorage.setItem(sessionKey, 'recorded');
            } catch {
                // The completed request remains cached for this page.
            }
        }).catch(() => {
            recording = undefined;
        });
    }, [pathname]);

    return null;
}
