import axios from 'axios';

export function logApiWarning(context: string, error: unknown) {
    if (axios.isAxiosError(error) && !error.response) {
        console.warn(`[API unreachable] ${context}: ${error.message}`);
        return;
    }
    const message = error instanceof Error ? error.message : String(error);
    console.warn(`${context}: ${message}`);
}
import type {
    Car,
    AdminCar,
    Booking,
    PublicBooking,
    CreateBookingRequest,
    AuthResponse,
    PaginatedResponse,
    DashboardStats,
    ActionLog,
    User,
    RegisterRequest,
    MembershipType, QueryParams, LoginRequest, BookingSummary, ManualBookingRequest, CarInput,
    InsuranceInput, UserInsurance, InsuranceGroup, InsuranceClient, CreateUserInput, RevenueAnalytics,
    FranchiseApplication, BackupHistoryEntry, InsuranceImportResult
} from './types';
import { storage } from '../utils/storage';
import { BRANDS } from '../constants/brands';

const API_URL = process.env.NEXT_PUBLIC_API_URL || process.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add token to requests
api.interceptors.request.use((config) => {
    const token = storage.getToken();
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Handle 409 Conflict (Optimistic Locking) errors globally
api.interceptors.response.use(
    (response) => response,
    (error: unknown) => {
        if (typeof window !== 'undefined' && axios.isAxiosError<unknown, unknown>(error) &&
            error.response?.status === 401 && error.config?.url !== '/auth/login') {
            const token = storage.getToken();
            if (token && error.config?.headers.get('Authorization') === `Bearer ${token}`) {
                storage.clearAuth();
                const pathname = window.location.pathname;
                if (pathname.startsWith('/admin/') && pathname !== '/admin/login') {
                    window.location.replace('/admin/login');
                } else if (pathname === '/profil') {
                    window.location.replace('/giris');
                }
            }
        }
        return Promise.reject(error);
    },
);

export async function recordSiteVisit(sessionId: string): Promise<void> {
    await axios.post<void>(`${API_URL}/visits`, { sessionId });
}

export const carService = {
    getAll: async (params?: QueryParams) => {
        const response = await api.get<PaginatedResponse<Car>>('/cars', { params });
        return response.data;
    },
    getById: async (id: string) => {
        const response = await api.get<{ data: Car }>(`/cars/${id}`);
        return response.data.data;
    },
    getAvailability: async (id: string, from: string, to: string) => {
        const response = await api.get<{ data: { carId: string; from: string; to: string; calendar: { date: string; status: 'booked' | 'available'; bookingId?: string }[]; ranges: { from: string; to: string; status: 'booked' | 'available'; bookingId?: string }[] } }>(`/cars/${id}/availability`, { params: { from, to } });
        return response.data.data;
    },
    getUsedBrands: async (type?: 'RENTAL' | 'SALE') => {
        const response = await api.get<{ success: boolean, data: { name: string, logoUrl: string }[] }>('/cars/brands', { params: { type } });
        return response.data.data;
    },
    getUsedCategories: async (type?: 'RENTAL' | 'SALE') => {
        const response = await api.get<{ success: boolean, data: string[] }>('/cars/categories', { params: { type } });
        return response.data.data;
    }
};

export const brandService = {
    getAll: async () => {
        return BRANDS;
    },
    getAllAdmin: async () => {
        try {
            const usedBrands = await carService.getUsedBrands();
            // Merge predefined brands with used brands that have a logoUrl (custom ones)
            const customBrands = usedBrands
                .filter(ub => ub.logoUrl && !BRANDS.some(b => b.name.toLowerCase() === ub.name.toLowerCase()))
                .map(ub => ({
                    id: ub.name.toLowerCase(),
                    name: ub.name,
                    logoUrl: ub.logoUrl!
                }));

            return [...BRANDS, ...customBrands];
        } catch (error) {
            logApiWarning('Failed to fetch dynamic brands', error);
            return BRANDS;
        }
    }
};

export const branchService = {
    getAll: async () => {
        const response = await api.get<{ success: boolean; data: { id: string; name: string; city: string }[] }>('/branches');
        return response.data.data;
    }
};

export const bookingService = {
    create: async (data: CreateBookingRequest) => {
        const response = await api.post<{ data: { bookingCode: string; booking: PublicBooking } }>('/bookings', data);
        return response.data;
    },
    getByCode: async (code: string) => {
        const response = await api.get<{ success: boolean; data: { booking: PublicBooking; summary: BookingSummary } }>(`/bookings/${code}`);
        return response.data.data;
    },
    extend: async (code: string, newDropoffDate: string) => {
        const response = await api.patch<{ data: { booking: PublicBooking; additionalPrice: number } }>(`/bookings/${code}/extend`, { newDropoffDate });
        return response.data.data;
    },
};

export const adminService = {
    login: async (credentials: LoginRequest) => {
        const response = await api.post<{ success: boolean; data: AuthResponse }>('/auth/login', credentials);
        if (response.data.data.token) {
            storage.setAuth(
                response.data.data.token,
                response.data.data.user,
                credentials.rememberMe || false
            );
        }
        return response.data.data;
    },
    logout: () => {
        storage.clearAuth();
    },
    isAuthenticated: () => {
        return storage.isAuthenticated();
    },
    getProfile: async () => {
        const response = await api.get<{ success: boolean; data: { user: User } }>('/auth/profile');
        return response.data.data.user;
    },
    updateProfile: async (data: {
        name?: string;
        phone?: string;
        tcNo?: string;
        companyName?: string;
        taxOffice?: string;
        companyAddress?: string;
        whatsappEnabled?: boolean;
        emailEnabled?: boolean;
        emailBookingEnabled?: boolean;
        emailInsuranceEnabled?: boolean;
    }) => {
        const response = await api.patch<{ success: true; data: { user: User } }>('/auth/profile', data);
        return response.data;
    },
    getSiteVisits: async () => {
        const response = await api.get<{ data: { totalVisits: number; uniqueIps: number } }>('/admin/visits');
        return response.data.data;
    },
    getDashboard: async () => {
        const response = await api.get<{ data: DashboardStats }>('/admin/dashboard');
        return response.data.data;
    },
    getBookings: async (params?: QueryParams) => {
        const response = await api.get<PaginatedResponse<Booking>>('/admin/bookings', { params });
        return response.data;
    },
    updateBookingDates: async (id: string, dates: { pickupDate: Date; dropoffDate: Date }) => {
        const response = await api.patch<{ success: boolean; message: string; data: Booking }>(`/admin/bookings/${id}/dates`, dates);
        return response.data;
    },
    cancelBooking: async (id: string) => {
        const response = await api.patch<{ success: boolean; message: string; data: Booking }>(`/admin/bookings/${id}/cancel`);
        return response.data;
    },
    startBooking: async (id: string) => {
        const response = await api.patch<{ success: boolean; message: string; data: Booking }>(`/admin/bookings/${id}/start`);
        return response.data;
    },
    completeBooking: async (id: string) => {
        const response = await api.patch<{ success: boolean; message: string; data: Booking }>(`/admin/bookings/${id}/complete`);
        return response.data;
    },
    markBookingAsPaid: async (id: string) => {
        const response = await api.patch<{ success: boolean; message: string; data: Booking }>(`/admin/bookings/${id}/pay`);
        return response.data;
    },
    createManualBooking: async (data: ManualBookingRequest) => {
        const response = await api.post<{ success: boolean; message: string; data: Booking }>('/admin/bookings', data);
        return response.data;
    },
    // Car management
    getCars: async (params?: Record<string, string | number | boolean | undefined>) => {
        const response = await api.get<PaginatedResponse<AdminCar>>('/cars/admin', { params });
        return response.data;
    },
    createCar: async (data: CarInput) => {
        const response = await api.post<{ data: AdminCar }>('/cars', data);
        return response.data.data;
    },
    updateCar: async (id: string, data: Partial<CarInput>) => {
        const response = await api.patch<{ data: AdminCar }>(`/cars/${id}`, data);
        return response.data.data;
    },
    deleteCar: async (id: string) => {
        const response = await api.delete<{ success: boolean; message: string }>(`/cars/${id}`);
        return response.data;
    },
    // Branches
    getBranches: async () => {
        const response = await api.get<{ success: boolean; data: { id: string; name: string; city: string }[] }>('/branches');
        return response.data.data;
    },
    // Insurance
    getInsurances: async (params?: QueryParams) => {
        const response = await api.get<{ success: boolean; data: InsuranceGroup[]; pagination: PaginatedResponse<InsuranceGroup>['pagination'] }>('/admin/insurances', { params });
        return response.data;
    },
    getInsuranceStats: async () => {
        const response = await api.get<{ success: boolean; data: { branch: string; count: number; revenue: number }[] }>('/admin/insurances/stats');
        return response.data;
    },
    createInsurance: async (data: InsuranceInput) => {
        const response = await api.post<{ success: boolean; data: UserInsurance }>('/admin/insurances', data);
        return response.data.data;
    },
    updateInsurance: async (id: string, data: Partial<InsuranceInput>) => {
        const response = await api.put<{ success: boolean; data: UserInsurance }>(`/admin/insurances/${id}`, data);
        return response.data.data;
    },
    deleteInsurance: async (id: string) => {
        const response = await api.delete<{ success: boolean; message: string }>(`/admin/insurances/${id}`);
        return response.data;
    },
    renewInsurance: async (id: string, startDate?: string) => {
        const response = await api.post<UserInsurance>(`/admin/insurances/${id}/renew`, { startDate });
        return response.data;
    },
    exportInsurances: async () => {
        return api.get<Blob>('/admin/insurances/export', {
            responseType: 'blob',
        });
    },
    importInsurances: async (data: FormData) => {
        const response = await api.post<{ success: boolean; message: string; data: InsuranceImportResult }>('/admin/insurances/import', data, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        return response.data;
    },
    searchClients: async (query: string) => {
        const response = await api.get<{ success: boolean; data: InsuranceClient[] }>('/admin/insurances/clients/search', { params: { query } });
        return response.data.data;
    },
    // Users
    getUsers: async (params?: { page?: number; limit?: number; search?: string; membershipType?: MembershipType; role?: string }) => {
        const response = await api.get<{ success: boolean; data: User[]; pagination: PaginatedResponse<User>['pagination'] }>('/admin/users', { params });
        return response.data;
    },
    createUser: async (data: CreateUserInput) => {
        const response = await api.post<{ success: boolean; data: User }>('/admin/users', data);
        return response.data.data;
    },
    deleteUser: async (id: string) => {
        const response = await api.delete<{ success: boolean; message: string }>(`/admin/users/${id}`);
        return response.data;
    },
    updateUser: async (id: string, data: { role?: User['role']; membershipType?: MembershipType }) => {
        const response = await api.patch<{ success: boolean; data: User; message: string }>(`/admin/users/${id}`, data);
        return response.data;
    },
    // Revenue Analytics
    getRevenueAnalytics: async (year?: number) => {
        const params = year ? { year } : {};
        const response = await api.get<{ success: boolean; data: RevenueAnalytics }>('/admin/revenue', { params });
        return response.data.data;
    },
    // Franchise Applications
    getFranchiseApplications: async (params?: QueryParams) => {
        const response = await api.get<{ success: boolean; data: FranchiseApplication[]; pagination: PaginatedResponse<FranchiseApplication>['pagination'] }>('/admin/franchise-applications', { params });
        return response.data;
    },
    getFranchiseApplicationById: async (id: string) => {
        const response = await api.get<{ success: boolean; data: FranchiseApplication }>(`/admin/franchise-applications/${id}`);
        return response.data.data;
    },
    updateFranchiseStatus: async (id: string, status: string, adminNote?: string) => {
        const response = await api.patch<{ success: boolean; data: FranchiseApplication }>(`/admin/franchise-applications/${id}/status`, { status, adminNote });
        return response.data.data;
    },
    markNotificationRead: async (id: string, type: 'booking' | 'franchise' | 'insurance') => {
        const response = await api.post<{ success: boolean }>('/admin/notifications/mark-read', { id, type });
        return response.data;
    },
    markAllNotificationsRead: async () => {
        const response = await api.post<{ success: boolean }>('/admin/notifications/mark-all-read');
        return response.data;
    },
    getAuditLogs: async (params?: QueryParams) => {
        const response = await api.get<PaginatedResponse<ActionLog>>('/admin/audit-logs', { params });
        return response.data;
    },
    // Backup Management
    triggerBackup: async () => {
        const response = await api.post<{ success: boolean; status: string; message: string }>('/admin/backup/run');
        return response.data;
    },
    getBackupHistory: async () => {
        const response = await api.get<{ success: boolean; data: BackupHistoryEntry[] }>('/admin/backup/history');
        return response.data;
    },
    sendBulkEmail: async (data: { subject: string; body: string; targets: string[] }) => {
        const response = await api.post<{ success: boolean; data: { sent: number; failed: number; totalRecipients: number }; message: string }>('/admin/bulk-email', data);
        return response.data;
    },
    getMemberBookings: async (userId: string) => {
        const response = await api.get<{ success: boolean; data: Booking[]; user: Pick<User, 'id' | 'name' | 'email' | 'phone'> }>(`/admin/users/${userId}/bookings`);
        return response.data;
    }
};

export const authService = {
    register: async (data: RegisterRequest) => {
        const response = await api.post<{ success: boolean; data: { message: string } }>('/auth/register', data);
        return response.data.data;
    },
    verifyEmail: async (token: string) => {
        const response = await api.post<{ success: boolean; data: { message: string } }>('/auth/verify-email', { token });
        return response.data.data;
    },
    resendVerification: async (email: string) => {
        const response = await api.post<{ success: boolean; data: { message: string } }>('/auth/resend-verification', { email });
        return response.data.data;
    },
    forgotPassword: async (email: string) => {
        const response = await api.post<{ success: boolean; data: { message: string } }>('/auth/forgot-password', { email });
        return response.data.data;
    },
    resetPassword: async (data: { token: string; newPassword: string }) => {
        const response = await api.post<{ success: boolean; data: { message: string; user: { role: string; membershipType: string } } }>('/auth/reset-password', data);
        return response.data.data;
    },
};

export const uploadService = {
    uploadImage: async (file: File) => {
        const formData = new FormData();
        formData.append('file', file);

        const response = await api.post<{ success: boolean; data: { url: string } }>('/upload', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data.data.url;
    }
};

export const franchiseService = {
    submitApplication: async (data: {
        contactName: string;
        contactEmail: string;
        contactPhone: string;
        companyName?: string;
        city: string;
        investmentBudget?: string;
        experience?: string;
        message?: string;
    }) => {
        const response = await api.post<{ success: boolean; data: { id: string; applicationNumber: string } }>('/franchise-applications/public', data);
        return response.data.data;
    }
};

export const settingsService = {
    getAll: async () => {
        const response = await api.get<{ success: boolean; data: Record<string, string> }>('/settings');
        return response.data.data;
    },
    update: async (settings: Record<string, string>) => {
        const response = await api.post<{ success: boolean; data: Record<string, string> }>('/settings', settings);
        return response.data.data;
    }
};

export default api;
