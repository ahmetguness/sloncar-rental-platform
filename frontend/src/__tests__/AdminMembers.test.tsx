import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor, fireEvent } from '../test/test-utils';
import { AdminDashboard } from '../_pages/AdminDashboard';
import { store } from '../store';
import type { DashboardStats } from '../services/types';
import { storage } from '../utils/storage';

vi.mock('../store/hooks', () => ({
    useAppDispatch: () => mockDispatch,
    useAppSelector: (selector: (state: ReturnType<typeof store.getState>) => unknown) => selector({ ...store.getState(), dashboard: { stats, revenueData: null, loading: false, error: null } }),
}));

const mockDispatch = vi.fn();
const stats: DashboardStats = {
    totalRevenue: 0,
    totalBookings: 0,
    activeBookings: 0,
    totalCars: 0,
    recentBookings: [],
    pendingFranchiseApplications: 0,
    newBookingsCount: 0,
    latestNewBookings: [],
    latestPendingFranchiseApplications: [],
    latestPaidBookings: [],
    totalInsurances: 0,
    newInsurancesCount: 0,
    latestExpiringInsurances: [],
};

// Mock assets
vi.mock('../assets/logo/logo.jpg', () => ({ default: 'test-logo' }));

// Mock formatters
vi.mock('../utils/formatters', () => ({
    formatPhoneNumber: (v: string) => v,
    cleanPhoneNumber: (v: string) => v.replace(/\D/g, '').slice(0, 10),
    normalizeEmail: (v: string) => v.toLowerCase(),
}));

// Mock Toast
const mockAddToast = vi.fn();
vi.mock('../components/ui/Toast', () => ({
    useToast: () => ({ addToast: mockAddToast }),
}));

// Mock adminService
const mockGetUsers = vi.fn();
const mockDeleteUser = vi.fn();
const mockCreateUser = vi.fn();
const mockUpdateUser = vi.fn();
vi.mock('../services/api', () => ({
    adminService: {
        getSiteVisits: vi.fn(async () => ({ uniqueIps: 7, totalVisits: 19 })),
        getUsers: (...args: unknown[]) => mockGetUsers(...args),
        deleteUser: (...args: unknown[]) => mockDeleteUser(...args),
        createUser: (...args: unknown[]) => mockCreateUser(...args),
        updateUser: (...args: unknown[]) => mockUpdateUser(...args),
    },
}));

// Mock useNavigate
const mockNavigate = vi.fn();
vi.mock('next/navigation', () => ({
    useRouter: () => ({ push: mockNavigate, replace: mockNavigate }),
}));

const adminUser = {
    id: 'admin-1',
    email: 'admin@test.com',
    name: 'Admin',
    role: 'ADMIN' as const,
    membershipType: 'INDIVIDUAL' as const,
};

const individualUser = {
    id: 'user-1',
    name: 'Ahmet Yılmaz',
    email: 'ahmet@test.com',
    phone: '5321234567',
    role: 'USER',
    membershipType: 'INDIVIDUAL' as const,
    createdAt: '2025-01-15T10:00:00Z',
};

const corporateUser = {
    id: 'user-2',
    name: 'Mehmet Demir',
    email: 'mehmet@sirket.com',
    phone: '5329876543',
    role: 'USER' as const,
    membershipType: 'CORPORATE' as const,
    companyName: 'ABC Lojistik A.Ş.',
    taxNumber: '1234567890',
    taxOffice: 'Kadıköy VD',
    companyAddress: 'İstanbul, Kadıköy',
    createdAt: '2025-02-20T10:00:00Z',
};

const mockUsersResponse = {
    success: true,
    data: [individualUser, corporateUser],
    pagination: { page: 1, limit: 10, total: 2, totalPages: 1 },
};

const authenticatedState = {
    auth: {
        user: adminUser,
        token: 'fake-token',
        isAuthenticated: true,
        status: 'idle' as const,
        error: null,
    },
};

describe('AdminDashboard', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        // Override storage mock to return admin user (test-utils defaults to null)
        vi.mocked(storage.getUser).mockReturnValue(adminUser);
        vi.mocked(storage.getToken).mockReturnValue('fake-token');
        mockGetUsers.mockResolvedValue(mockUsersResponse);
    });

    it('displays membership type column with Bireysel/Kurumsal badges', async () => {
        render(<AdminDashboard />, { preloadedState: authenticatedState });
        fireEvent.click(screen.getByRole('button', { name: 'Üyeler' }));

        await waitFor(() => {
            expect(screen.getByText('Ahmet Yılmaz')).toBeInTheDocument();
        });

        // Column header
        expect(screen.getByText('Üyelik Tipi')).toBeInTheDocument();

        // Bireysel badge for individual user (also appears in filter dropdown, so use getAllByText)
        const bireyselElements = screen.getAllByText('Bireysel');
        // At least one should be the badge (span element with badge styling)
        const bireyselBadge = bireyselElements.find(el => el.tagName === 'SPAN');
        expect(bireyselBadge).toBeTruthy();

        // Kurumsal badge for corporate user
        const kurumsalElements = screen.getAllByText('Kurumsal');
        const kurumsalBadge = kurumsalElements.find(el => el.tagName === 'SPAN');
        expect(kurumsalBadge).toBeTruthy();
    });

    it('displays membership type filter dropdown with correct options', async () => {
        render(<AdminDashboard />, { preloadedState: authenticatedState });
        fireEvent.click(screen.getByRole('button', { name: 'Üyeler' }));

        await waitFor(() => {
            expect(screen.getByText('Ahmet Yılmaz')).toBeInTheDocument();
        });

        const filterSelect = screen.getByRole('combobox');
        expect(filterSelect).toBeInTheDocument();

        const options = filterSelect.querySelectorAll('option');
        const optionValues = Array.from(options).map(o => o.getAttribute('value'));
        expect(optionValues).toContain('');
        expect(optionValues).toContain('INDIVIDUAL');
        expect(optionValues).toContain('CORPORATE');
    });

    it('calls getUsers with membershipType filter when filter is changed', async () => {
        render(<AdminDashboard />, { preloadedState: authenticatedState });
        fireEvent.click(screen.getByRole('button', { name: 'Üyeler' }));

        await waitFor(() => {
            expect(screen.getByText('Ahmet Yılmaz')).toBeInTheDocument();
        });

        mockGetUsers.mockClear();

        // Change filter to CORPORATE
        const filterSelect = screen.getByRole('combobox');
        fireEvent.change(filterSelect, { target: { value: 'CORPORATE' } });

        await waitFor(() => {
            expect(mockGetUsers).toHaveBeenCalledWith(
                expect.objectContaining({ membershipType: 'CORPORATE' as const })
            );
        });
    });

    it('calls getUsers with INDIVIDUAL filter when Bireysel is selected', async () => {
        render(<AdminDashboard />, { preloadedState: authenticatedState });
        fireEvent.click(screen.getByRole('button', { name: 'Üyeler' }));

        await waitFor(() => {
            expect(screen.getByText('Ahmet Yılmaz')).toBeInTheDocument();
        });

        mockGetUsers.mockClear();

        // Change filter to INDIVIDUAL
        const filterSelect = screen.getByRole('combobox');
        fireEvent.change(filterSelect, { target: { value: 'INDIVIDUAL' } });

        await waitFor(() => {
            expect(mockGetUsers).toHaveBeenCalledWith(
                expect.objectContaining({ membershipType: 'INDIVIDUAL' as const })
            );
        });
    });
});
