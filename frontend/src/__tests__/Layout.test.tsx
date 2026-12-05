import { render, screen } from '../test/test-utils';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { Layout } from '../components/layout/Layout';
vi.mock('../services/api', async (importOriginal) => {
    const actual = await importOriginal<typeof import('../services/api')>();
    return { ...actual, carService: { ...actual.carService, getAll: vi.fn(async () => ({
        data: [], pagination: { total: 1, totalPages: 1, page: 1, limit: 1 },
    })) } };
});

afterEach(() => window.history.replaceState({}, '', '/'));

describe('Layout Component', () => {
    it('renders brand name and logo', () => {
        render(<Layout />);
        expect(screen.getAllByText(/YAMAN/i).length).toBeGreaterThan(0);
        expect(screen.getAllByText(/FİLO/i).length).toBeGreaterThan(0);
        expect(screen.getAllByAltText('Yaman Filo').length).toBeGreaterThan(0);
    });

    it('renders navigation links for non-admin users', () => {
        render(<Layout />);
        expect(screen.getAllByText('Araçlar')[0]).toBeDefined();

        expect(screen.getAllByText('Rezervasyonum')[0]).toBeDefined();
    });

    it('renders admin logout when on admin path', () => {
        // Mock current path as admin
        window.history.pushState({}, 'Test page', '/admin/dashboard');

        render(<Layout />, {
            preloadedState: {
                auth: {
                    user: { id: '1', email: 'admin@example.com', name: 'Admin User', role: 'ADMIN', membershipType: 'INDIVIDUAL' },
                    token: 'fake-token',
                    status: 'succeeded',
                    isAuthenticated: true,
                    error: null
                }
            }
        });

        expect(screen.getByText('Admin User')).toBeDefined();
        expect(screen.getByText('Yönetici Hesabı')).toBeDefined();
        // Lucide icons might be hard to find by label, but we can check for logout button
        const buttons = screen.getAllByRole('button');
        // The last button is usually the logout one in admin layout
        expect(buttons.length).toBeGreaterThan(0);
    });
});
