export interface Car {
    id: string;
    brand: string;
    brandLogo?: string;
    model: string;
    year: number;
    transmission: 'MANUAL' | 'AUTO';
    fuel: 'PETROL' | 'DIESEL' | 'ELECTRIC' | 'HYBRID' | 'LPG';
    category: 'ECONOMY' | 'COMPACT' | 'MIDSIZE' | 'FULLSIZE' | 'SUV' | 'VAN' | 'LUXURY';
    seats: number;
    doors: number;
    color: string;
    dailyPrice: string | number; // Decimal comes as string often, but we handle number
    mileage: number;
    images: string[];
    status: 'ACTIVE' | 'INACTIVE' | 'MAINTENANCE';
    isFeatured: boolean;
    accidentDescription?: string;
    changedParts?: string[];
    paintedParts?: string[];
    features?: string[];
    type?: 'RENTAL' | 'SALE';
    salePrice?: string | number;
    description?: string;
    largeLuggage?: number;
    smallLuggage?: number;
    hasAirbag?: boolean;
    hasABS?: boolean;
    minDriverAge?: number;
    minLicenseYear?: number;
    branchId: string;
    branch?: Branch;
}

export interface AdminCar extends Car {
    plateNumber: string;
}

export interface Branch {
    id: string;
    name: string;
    address: string;
    city: string;
    phone?: string;
}

export interface Booking {
    id: string;
    bookingCode: string;
    carId: string;
    car?: AdminCar;
    userId?: string;
    customerName: string;
    customerSurname: string;
    customerPhone: string;
    customerEmail?: string;
    customerTC?: string;
    customerCompanyTitle?: string;
    customerIdentitySerial?: string;
    customerBirthDate?: string;
    customerBirthPlace?: string;
    customerDriverLicense?: string;
    customerLicenseIssuedPlace?: string;
    customerLicenseIssuedDate?: string;
    customerLicenseClass?: string;
    customerIsForeignLicense?: boolean;
    customerAddress?: string;
    notes?: string;
    pickupDate: string; // ISO Date string
    dropoffDate: string; // ISO Date string
    originalDropoffDate?: string;
    pickupBranchId: string;
    pickupBranch?: Branch;
    dropoffBranchId: string;
    dropoffBranch?: Branch;
    totalPrice: number;
    status: 'RESERVED' | 'ACTIVE' | 'COMPLETED' | 'CANCELLED';
    paymentStatus: 'UNPAID' | 'PAID';
    paymentRef?: string;
    paidAt?: string;
    expiresAt?: string;
    createdAt: string;
}

export type PublicBooking = Pick<Booking, 'bookingCode' | 'pickupDate' | 'dropoffDate' | 'createdAt' | 'status' | 'paymentStatus'> & {
    totalPrice: number | string | null;
    car: (Pick<Car, 'brand' | 'model' | 'images' | 'fuel' | 'transmission' | 'color'> & { brandLogo: string | null }) | null;
};

export interface CreateBookingRequest {
    carId: string;
    customerName: string;
    customerSurname: string;
    customerPhone: string;
    customerEmail: string;
    customerTC: string;
    customerCompanyTitle?: string;
    customerIdentitySerial: string;
    customerBirthDate: string;
    customerBirthPlace: string;
    customerDriverLicense: string;
    customerLicenseIssuedPlace: string;
    customerLicenseIssuedDate: string;
    customerLicenseClass: string;
    customerIsForeignLicense?: boolean;
    customerAddress: string;
    pickupDate: string;
    dropoffDate: string;
    pickupBranchId: string;
    dropoffBranchId: string;
    notes?: string;
    kvkkAccepted: boolean;
}

export type UserRole = 'ADMIN' | 'STAFF' | 'USER';

export type MembershipType = 'INDIVIDUAL' | 'CORPORATE';

export interface User {
    id: string;
    email: string;
    name: string;
    role: UserRole;
    phone?: string;
    membershipType: MembershipType;
    // Bireysel alanlar
    tcNo?: string;
    // Kurumsal alanlar
    companyName?: string;
    taxNumber?: string;
    taxOffice?: string;
    companyAddress?: string;
    // Bildirim tercihleri
    whatsappEnabled?: boolean;
    emailEnabled?: boolean;
    emailBookingEnabled?: boolean;
    emailInsuranceEnabled?: boolean;
    emailCampaignEnabled?: boolean;
    createdAt?: string;
}

interface BaseRegisterRequest {
    email: string;
    password: string;
    name: string;
    phone?: string;
    emailCampaignEnabled?: boolean;
    kvkkAccepted: boolean;
}

export interface IndividualRegisterRequest extends BaseRegisterRequest {
    membershipType: 'INDIVIDUAL';
    tcNo?: string;
}

export interface CorporateRegisterRequest extends BaseRegisterRequest {
    membershipType: 'CORPORATE';
    companyName: string;
    taxNumber: string;
    taxOffice?: string;
    companyAddress?: string;
}

export type RegisterRequest = IndividualRegisterRequest | CorporateRegisterRequest;

export interface AuthResponse {
    user: User;
    token: string;
}

export interface DashboardStats {
    totalRevenue: number;
    totalBookings: number;
    activeBookings: number;
    totalCars: number;
    recentBookings: DashboardBooking[];
    pendingFranchiseApplications: number;
    newBookingsCount: number;
    latestNewBookings: DashboardBooking[];
    latestPendingFranchiseApplications: FranchiseApplication[];
    latestPaidBookings: DashboardBooking[];
    totalInsurances: number;
    newInsurancesCount: number;
    latestExpiringInsurances: UserInsurance[];
}

export interface PaginatedResponse<T> {
    data: T[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}

export type InsuranceBranch = 'KASKO' | 'DASK' | 'TRAFIK' | 'KONUT' | 'SAGLIK' | 'DIGER';

export interface UserInsurance {
    id: string;
    month: string;
    startDate: string;
    tcNo: string;
    fullName: string;
    profession?: string;
    phone?: string;
    plate?: string;
    serialOrOrderNo?: string;
    amount: number;
    branch: InsuranceBranch;
    company: string;
    policyNo: string;
    description?: string;

    userId?: string;
    user?: {
        name: string;
        email: string;
    };
    adminRead: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface ActionLog {
    id: string;
    userId: string;
    user?: {
        id: string;
        name: string;
        email: string;
        role: UserRole;
    };
    action: string;
    details?: string;
    ipAddress?: string;
    userAgent?: string;
    createdAt: string;
}

export type DashboardBooking = Omit<Booking, 'car'> & {
    car?: Pick<Car, 'brand' | 'model'>;
    adminRead: boolean;
};

export interface FranchiseApplication {
    id: string;
    contactName: string;
    contactEmail: string;
    contactPhone: string;
    companyName?: string;
    city?: string;
    status: 'DRAFT' | 'SUBMITTED' | 'IN_REVIEW' | 'APPROVED' | 'REJECTED';
    submittedAt: string | null;
    createdAt: string;
    adminRead: boolean;
    details?: { applicationNumber?: string; investmentBudget?: string; experience?: unknown; message?: unknown };
}

export interface InsuranceGroup {
    tcNo: string;
    fullName: string;
    phone: string | null;
    profession: string | null;
    plate: string | null;
    insuranceCount: number;
    insurances: UserInsurance[];
    representativeInsurance: UserInsurance;
}

export interface RevenueAnalytics {
    weekly: { week: string; revenue: number; bookings: number }[];
    monthly: { month: string; revenue: number; bookings: number }[];
    yearly: { year: number; revenue: number; bookings: number }[];
    byCategory: { name: string; value: number }[];
    byBrand: { name: string; value: number }[];
    availableYears: number[];
    summary: { currentMonth: number; lastMonth: number; currentYear: number; growth: number };
}

export interface BackupHistoryEntry {
    timestamp: number;
    date: string;
    status: 'SUCCESS' | 'SKIPPED' | 'FAILED';
    type: 'AUTO' | 'MANUAL';
    message?: string;
    files?: string[];
}

export type QueryParams = Record<string, string | number | boolean | undefined>;

export interface LoginRequest {
    email: string;
    password: string;
    rememberMe?: boolean;
}

export interface BookingSummary {
    totalDays: number;
    daysUntilPickup: number;
    daysUntilDropoff: number;
    canExtend: boolean;
    isExtended: boolean;
    isPaid: boolean;
}

export type ManualBookingRequest = Omit<CreateBookingRequest, 'kvkkAccepted'> & {
    paymentMethod: 'CASH' | 'POS';
    isActive?: boolean;
    totalPrice?: number;
};

type RequiredCarFields = 'brand' | 'model' | 'year' | 'transmission' | 'fuel' | 'category' |
    'seats' | 'doors' | 'color' | 'plateNumber' | 'mileage' | 'branchId';

export type CarInput = Pick<AdminCar, RequiredCarFields> &
    Partial<Omit<AdminCar, RequiredCarFields | 'id' | 'branch' | 'dailyPrice' | 'salePrice'>> & {
        dailyPrice?: number;
        salePrice?: number;
        weeklyPrice?: number;
        deposit?: number;
        version?: number;
    };
export type InsuranceInput = Omit<UserInsurance, 'id' | 'createdAt' | 'updatedAt' | 'adminRead' | 'user'>;
export type InsuranceClient = Pick<UserInsurance, 'tcNo' | 'fullName' | 'profession' | 'phone' | 'plate' | 'userId'>;
export type CreateUserInput = Pick<User, 'name' | 'email' | 'phone' | 'role' | 'companyName' | 'taxNumber' | 'taxOffice' | 'companyAddress' | 'tcNo'> & { password: string; membershipType?: MembershipType };

export interface InsuranceImportResult {
    insertedCount: number;
    duplicateCount: number;
    failedCount: number;
    failedRows: { rowNumber: number; error: string; rowData: { policyNo: unknown; fullName: unknown } }[];
}
