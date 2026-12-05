import prisma from '../../lib/prisma.js';
import { BookingStatus, type Prisma, type FranchiseApplication, type UserRole } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { ApiError } from '../../middlewares/errorHandler.js';

type DashboardBooking = Prisma.BookingGetPayload<{ include: { car: { select: { brand: true; model: true } } } }>;
type DashboardInsurance = Prisma.InsuranceGetPayload<{ include: { user: { select: { name: true; email: true } } } }>;

export interface DashboardStats {
    totalRevenue: number;
    totalBookings: number;
    activeBookings: number;
    totalCars: number;
    totalUsers: number;
    recentBookings: DashboardBooking[];
    pendingFranchiseApplications: number;
    newBookingsCount: number;
    latestNewBookings: DashboardBooking[];
    latestPendingFranchiseApplications: FranchiseApplication[];
    latestPaidBookings: DashboardBooking[];
    totalInsurances: number;
    newInsurancesCount: number;
    latestExpiringInsurances: DashboardInsurance[];
}

export async function markNotificationRead(id: string, type: 'booking' | 'franchise' | 'insurance'): Promise<void> {
    if (type === 'booking') {
        // ID might have suffix like _paid, remove it if present, though usually we pass raw ID
        // The frontend passes exact ID. For paid bookings, we might have a suffix in frontend state but we should pass distinct ID?
        // Actually, for paid bookings, the notification ID in frontend is "id_paid".
        // We should handle that.
        const cleanId = id.replace('_paid', '');
        await prisma.booking.update({
            where: { id: cleanId },
            data: { adminRead: true }
        });
    } else if (type === 'franchise') {
        await prisma.franchiseApplication.update({
            where: { id },
            data: { adminRead: true }
        });
    } else if (type === 'insurance') {
        const cleanId = id.replace('_insurance', '');
        await prisma.insurance.update({
            where: { id: cleanId },
            data: { adminRead: true }
        });
    }
}

export async function markAllNotificationsRead(): Promise<void> {
    await Promise.all([
        prisma.booking.updateMany({
            where: { adminRead: false },
            data: { adminRead: true }
        }),
        prisma.franchiseApplication.updateMany({
            where: { adminRead: false },
            data: { adminRead: true }
        }),
        prisma.insurance.updateMany({
            where: { adminRead: false },
            data: { adminRead: true }
        })
    ]);
}

export interface RevenueAnalytics {
    weekly: { week: string; revenue: number; bookings: number }[];
    monthly: { month: string; revenue: number; bookings: number }[];
    yearly: { year: number; revenue: number; bookings: number }[];
    byCategory: { name: string; value: number }[];
    byBrand: { name: string; value: number }[];
    availableYears: number[];
    summary: {
        currentMonth: number;
        lastMonth: number;
        currentYear: number;
        growth: number;
    };
}

export async function getDashboardStats(): Promise<DashboardStats> {


    const [
        totalBookings,
        activeBookings,
        revenueAggregate,
        totalCars,
        totalUsers,
        recentBookings,
        pendingFranchiseApplications,
        newBookingsCount,
        latestNewBookings,
        latestPendingFranchiseApplications,
        latestPaidBookings,
        totalInsurances,
        newInsurancesCount,
        latestExpiringInsurances
    ] = await Promise.all([
        prisma.booking.count(),
        prisma.booking.count({ where: { status: BookingStatus.ACTIVE } }),
        prisma.booking.aggregate({
            where: { status: BookingStatus.COMPLETED },
            _sum: { totalPrice: true }
        }),
        prisma.car.count({ where: { status: { not: 'INACTIVE' } } }),
        prisma.user.count(),
        prisma.booking.findMany({
            take: 5,
            orderBy: { createdAt: 'desc' },
            include: {
                car: { select: { brand: true, model: true } }
            }
        }),
        prisma.franchiseApplication.count({ where: { status: 'SUBMITTED' } }),
        prisma.booking.count({ where: { status: 'RESERVED' } }),
        prisma.booking.findMany({
            where: { status: 'RESERVED', adminRead: false },
            take: 10,
            orderBy: { createdAt: 'desc' },
            include: { car: { select: { brand: true, model: true } } }
        }),
        prisma.franchiseApplication.findMany({
            where: { status: 'SUBMITTED', adminRead: false },
            take: 10,
            orderBy: { submittedAt: 'desc' }
        }),
        prisma.booking.findMany({
            where: { paymentStatus: 'PAID', adminRead: false },
            take: 10,
            orderBy: { paidAt: 'desc' },
            include: { car: { select: { brand: true, model: true } } }
        }),
        prisma.insurance.count({ where: { adminRead: true } }), // Assuming isActive is gone, using adminRead or just count
        prisma.insurance.count({ where: { adminRead: false } }),
        prisma.insurance.findMany({
            where: { adminRead: false },
            take: 5,
            orderBy: { startDate: 'desc' },
            include: { user: { select: { name: true, email: true } } }
        })
    ]);

    const totalRevenue = Number(revenueAggregate._sum.totalPrice || 0);

    return {
        totalRevenue,
        totalBookings,
        activeBookings,
        totalCars,
        totalUsers,
        recentBookings,
        pendingFranchiseApplications,
        newBookingsCount,
        latestNewBookings,
        latestPendingFranchiseApplications,
        latestPaidBookings,
        totalInsurances,
        newInsurancesCount,
        latestExpiringInsurances
    };
}

export async function getRevenueAnalytics(year?: number): Promise<RevenueAnalytics> {
    const currentYear = year || new Date().getFullYear();
    const today = new Date();

    // 1. Prepare date ranges
    const startOfYear = new Date(currentYear, 0, 1);
    const endOfYear = new Date(currentYear, 11, 31, 23, 59, 59, 999);
    const weeksAgo12 = new Date();
    weeksAgo12.setDate(weeksAgo12.getDate() - (12 * 7));
    const startOf5YearsAgo = new Date(today.getFullYear() - 4, 0, 1);

    const paidNotCancelled = { paymentStatus: 'PAID' as const, status: { not: 'CANCELLED' as const } };

    // Run ALL queries in parallel instead of sequentially
    const [monthlyStats, weeklyStats, yearlyStats, oldestBooking] = await Promise.all([
        // Monthly stats using groupBy
        prisma.booking.groupBy({
            by: ['pickupDate'],
            where: {
                ...paidNotCancelled,
                pickupDate: { gte: startOfYear, lte: endOfYear }
            },
            _sum: { totalPrice: true },
            _count: { _all: true }
        }),
        // Weekly stats (last 12 weeks)
        prisma.booking.groupBy({
            by: ['pickupDate'],
            where: {
                ...paidNotCancelled,
                pickupDate: { gte: weeksAgo12 }
            },
            _sum: { totalPrice: true },
            _count: { _all: true }
        }),
        // Yearly stats (last 5 years)
        prisma.booking.groupBy({
            by: ['pickupDate'],
            where: {
                ...paidNotCancelled,
                pickupDate: { gte: startOf5YearsAgo }
            },
            _sum: { totalPrice: true },
            _count: { _all: true }
        }),
        prisma.booking.findFirst({
            orderBy: { pickupDate: 'asc' },
            select: { pickupDate: true }
        })
    ]);

    // For Category and Brand distribution, we still need a grouped query or discrete queries
    const [categoryStats, brandStats] = await Promise.all([
        prisma.booking.findMany({
            where: { ...paidNotCancelled, pickupDate: { gte: startOfYear, lte: endOfYear } },
            select: { totalPrice: true, car: { select: { category: true } } }
        }),
        prisma.booking.findMany({
            where: { ...paidNotCancelled, pickupDate: { gte: startOfYear, lte: endOfYear } },
            select: { totalPrice: true, car: { select: { brand: true } } }
        })
    ]);

    const monthNames = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
        'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];

    // Process Monthly
    const monthly = monthNames.map((name, index) => {
        const monthFiltered = monthlyStats.filter(s => s.pickupDate.getMonth() === index);
        return {
            month: name,
            revenue: monthFiltered.reduce((sum, s) => sum + Number(s._sum.totalPrice || 0), 0),
            bookings: monthFiltered.reduce((sum, s) => sum + s._count._all, 0)
        };
    });

    // Process Category & Brand
    const categoryMap = new Map<string, number>();
    categoryStats.forEach(s => {
        const cat = s.car?.category || 'Diğer';
        categoryMap.set(cat, (categoryMap.get(cat) || 0) + Number(s.totalPrice || 0));
    });
    const byCategory = Array.from(categoryMap.entries()).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);

    const brandMap = new Map<string, number>();
    brandStats.forEach(s => {
        const brand = s.car?.brand || 'Diğer';
        brandMap.set(brand, (brandMap.get(brand) || 0) + Number(s.totalPrice || 0));
    });
    const byBrand = Array.from(brandMap.entries()).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value).slice(0, 10);

    // Process Weekly
    const weekly: { week: string; revenue: number; bookings: number }[] = [];
    for (let i = 11; i >= 0; i--) {
        const weekStart = new Date();
        weekStart.setDate(weekStart.getDate() - (i * 7));
        weekStart.setHours(0, 0, 0, 0);
        const weekEnd = new Date(weekStart);
        weekEnd.setDate(weekEnd.getDate() + 7);

        const weekData = weeklyStats.filter(s => s.pickupDate >= weekStart && s.pickupDate < weekEnd);
        const monthName = monthNames[weekStart.getMonth()] || 'Oca';

        weekly.push({
            week: `${Math.ceil(weekStart.getDate() / 7)}. Hafta ${monthName.slice(0, 3)}`,
            revenue: weekData.reduce((sum, s) => sum + Number(s._sum.totalPrice || 0), 0),
            bookings: weekData.reduce((sum, s) => sum + s._count._all, 0)
        });
    }

    // Process Yearly
    const yearlyMap = new Map<number, { revenue: number; count: number }>();
    yearlyStats.forEach(s => {
        const y = s.pickupDate.getFullYear();
        const existing = yearlyMap.get(y) || { revenue: 0, count: 0 };
        existing.revenue += Number(s._sum.totalPrice || 0);
        existing.count += s._count._all;
        yearlyMap.set(y, existing);
    });

    const yearly: { year: number; revenue: number; bookings: number }[] = [];
    for (let y = today.getFullYear() - 4; y <= today.getFullYear(); y++) {
        const data = yearlyMap.get(y) || { revenue: 0, count: 0 };
        yearly.push({ year: y, revenue: data.revenue, bookings: data.count });
    }

    const availableYears = [];
    const startYear = oldestBooking ? oldestBooking.pickupDate.getFullYear() : 2020;
    for (let y = today.getFullYear(); y >= startYear; y--) availableYears.push(y);
    const uniqueYears = Array.from(new Set(availableYears)).sort((a, b) => b - a);

    const currentMonthIdx = today.getMonth();
    let currentMonthRevenue = 0;
    let lastMonthRevenue = 0;
    let currentYearRevenue = 0;

    if (currentYear === today.getFullYear()) {
        currentMonthRevenue = monthly[currentMonthIdx]?.revenue || 0;
        lastMonthRevenue = monthly[currentMonthIdx - 1]?.revenue || 0;
        currentYearRevenue = monthly.reduce((sum, m) => sum + m.revenue, 0);
    } else {
        currentYearRevenue = monthly.reduce((sum, m) => sum + m.revenue, 0);
    }

    const growth = lastMonthRevenue > 0 ? ((currentMonthRevenue - lastMonthRevenue) / lastMonthRevenue) * 100 : 0;

    return {
        weekly,
        monthly,
        yearly,
        byCategory,
        byBrand,
        availableYears: uniqueYears,
        summary: {
            currentMonth: currentMonthRevenue,
            lastMonth: lastMonthRevenue,
            currentYear: currentYearRevenue,
            growth: Math.round(growth * 10) / 10
        }
    };
}

export async function getUsers(params: { page?: number; limit?: number; search?: string; membershipType?: 'INDIVIDUAL' | 'CORPORATE'; role?: string } = {}) {
    const { page = 1, limit = 10, search, membershipType, role } = params;
    const skip = (page - 1) * limit;

    const where: Prisma.UserWhereInput = {};
    if (search) {
        where.OR = [
            { name: { contains: search, mode: 'insensitive' } },
            { email: { contains: search, mode: 'insensitive' } },
            { phone: { contains: search, mode: 'insensitive' } },
            { companyName: { contains: search, mode: 'insensitive' } },
            { taxNumber: { contains: search, mode: 'insensitive' } }
        ];
    }

    if (membershipType) {
        where.membershipType = membershipType;
    }

    if (role === 'ADMIN_STAFF') {
        where.role = { in: ['ADMIN', 'STAFF'] };
    } else if (role) {
        where.role = role as UserRole;
    }

    const [users, total] = await Promise.all([
        prisma.user.findMany({
            where,
            select: {
                id: true,
                name: true,
                email: true,
                phone: true,
                role: true,
                membershipType: true,
                companyName: true,
                taxNumber: true,
                version: true,
                createdAt: true
            },
            orderBy: { name: 'asc' },
            skip,
            take: limit
        }),
        prisma.user.count({ where })
    ]);

    return {
        data: users,
        pagination: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit)
        }
    };
}

type CreateUserData = Pick<Prisma.UserCreateInput, "name" | "email" | "phone" | "role" | "membershipType" | "tcNo" | "companyName" | "taxNumber" | "taxOffice" | "companyAddress"> & { password: string };

export async function createUser(data: CreateUserData) {
    const { name, email, password, phone, role, membershipType, tcNo, companyName, taxNumber, taxOffice, companyAddress } = data;

    // Check if user exists
    const existingUser = await prisma.user.findUnique({
        where: { email }
    });

    if (existingUser) {
        throw new Error('Bu e-posta adresi ile kayıtlı kullanıcı var.');
    }

    // Kurumsal ise taxNumber benzersizlik kontrolü
    if (membershipType === 'CORPORATE' && taxNumber) {
        const existingTax = await prisma.user.findUnique({
            where: { taxNumber }
        });
        if (existingTax) {
            throw ApiError.conflict('Bu vergi numarası ile kayıtlı bir kurumsal üyelik var');
        }
    }

    const saltRounds = process.env.NODE_ENV === 'test' ? 1 : 12;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    // Ortak alanlar
    const userData: Prisma.UserCreateInput = {
        name,
        email,
        passwordHash,
        phone,
        role: role || 'USER',
        membershipType: membershipType || 'INDIVIDUAL',
        isEmailVerified: true, // Admin tarafından oluşturulan kullanıcılar doğrulanmış sayılır
    };

    // Tipe özgü alanlar
    if (membershipType === 'CORPORATE') {
        userData.companyName = companyName;
        userData.taxNumber = taxNumber;
        userData.taxOffice = taxOffice ?? null;
        userData.companyAddress = companyAddress ?? null;
    } else {
        userData.tcNo = tcNo ?? null;
    }

    return prisma.user.create({
        data: userData,
        select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            role: true,
            membershipType: true,
            companyName: true,
            taxNumber: true,
            whatsappEnabled: true,
            createdAt: true,
            updatedAt: true,
            version: true
        }
    });
}

export async function deleteUser(id: string) {
    return prisma.user.delete({
        where: { id },
        select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            role: true,
            createdAt: true
        }
    });
}

export interface UpdateUserData {
    role?: 'ADMIN' | 'STAFF' | 'USER';
    membershipType?: 'INDIVIDUAL' | 'CORPORATE';
    companyName?: string;
    taxNumber?: string;
    taxOffice?: string | null;
    companyAddress?: string | null;
    tcNo?: string | null;
    version?: number;
}

const userSelectFields = {
    id: true,
    name: true,
    email: true,
    phone: true,
    role: true,
    membershipType: true,
    companyName: true,
    taxNumber: true,
    taxOffice: true,
    companyAddress: true,
    tcNo: true,
    whatsappEnabled: true,
    createdAt: true,
    updatedAt: true,
    version: true
};

export async function updateUser(id: string, data: UpdateUserData) {
    const { version: expectedVersion, membershipType, companyName, taxNumber, taxOffice, companyAddress, tcNo, ...rest } = data;

    // Build update payload
    const updateData: Prisma.UserUpdateInput = {
        ...rest,
        ...(rest.role !== undefined && { sessionVersion: { increment: 1 } }),
    };

    // Handle membershipType change
    if (membershipType) {
        if (membershipType !== 'INDIVIDUAL' && membershipType !== 'CORPORATE') {
            throw ApiError.badRequest('membershipType INDIVIDUAL veya CORPORATE olmalıdır');
        }

        // Validate required fields when changing to CORPORATE
        if (membershipType === 'CORPORATE') {
            if (!companyName || companyName.trim().length < 2) {
                throw ApiError.badRequest('Kurumsal üyelik için şirket adı zorunludur');
            }
            if (!taxNumber || !/^\d{10}$/.test(taxNumber)) {
                throw ApiError.badRequest('Kurumsal üyelik için geçerli bir vergi numarası (10 hane) zorunludur');
            }

            // Check taxNumber uniqueness (exclude current user)
            const existingTax = await prisma.user.findFirst({
                where: { taxNumber, id: { not: id } }
            });
            if (existingTax) {
                throw ApiError.conflict('Bu vergi numarası ile kayıtlı bir kurumsal üyelik var');
            }

            updateData.membershipType = membershipType;
            updateData.companyName = companyName;
            updateData.taxNumber = taxNumber;
            updateData.taxOffice = taxOffice ?? null;
            updateData.companyAddress = companyAddress ?? null;
            // Clear individual-specific fields
            updateData.tcNo = null;
        } else {
            // Changing to INDIVIDUAL
            updateData.membershipType = membershipType;
            updateData.tcNo = tcNo ?? null;
            // Clear corporate-specific fields
            updateData.companyName = null;
            updateData.taxNumber = null;
            updateData.taxOffice = null;
            updateData.companyAddress = null;
        }
    } else {
        // No membershipType change — pass through membership-related fields if provided
        if (companyName !== undefined) updateData.companyName = companyName;
        if (taxNumber !== undefined) updateData.taxNumber = taxNumber;
        if (taxOffice !== undefined) updateData.taxOffice = taxOffice;
        if (companyAddress !== undefined) updateData.companyAddress = companyAddress;
        if (tcNo !== undefined) updateData.tcNo = tcNo;
    }

    if (expectedVersion !== undefined) {
        const result = await prisma.user.updateMany({
            where: { id, version: expectedVersion },
            data: { ...updateData, version: { increment: 1 } },
        });

        if (result.count === 0) {
            throw ApiError.conflict(
                'Bu kullanıcı başka bir admin tarafından değiştirilmiş. Lütfen sayfayı yenileyip tekrar deneyin.'
            );
        }

        return prisma.user.findUnique({
            where: { id },
            select: userSelectFields
        });
    }

    return prisma.user.update({
        where: { id },
        data: updateData,
        select: userSelectFields
    });
}


export async function getMemberBookings(userId: string) {
    // Verify user exists
    const user = await prisma.user.findUnique({
        where: { id: userId },
        select: { id: true, name: true, email: true, phone: true }
    });

    if (!user) {
        throw ApiError.notFound('Kullanıcı bulunamadı');
    }

    // Match by userId OR by email/phone to catch bookings made before userId tracking
    const conditions: Prisma.BookingWhereInput[] = [{ userId }];
    if (user.email) {
        conditions.push({ customerEmail: user.email });
    }
    if (user.phone) {
        conditions.push({ customerPhone: user.phone });
    }

    const bookings = await prisma.booking.findMany({
        where: { OR: conditions },
        include: {
            car: {
                select: {
                    id: true,
                    brand: true,
                    model: true,
                    plateNumber: true,
                    dailyPrice: true,
                    images: true,
                }
            },
            pickupBranch: { select: { id: true, name: true, city: true } },
            dropoffBranch: { select: { id: true, name: true, city: true } },
        },
        orderBy: { createdAt: 'desc' }
    });

    // Deduplicate in case same booking matches multiple conditions
    const uniqueBookings = Array.from(
        new Map(bookings.map(b => [b.id, b])).values()
    );

    return { user, bookings: uniqueBookings };
}

export async function getRecipientsByTarget(targets: string[]): Promise<string[]> {
    const conditions: Prisma.UserWhereInput[] = [];

    for (const target of targets) {
        if (target === 'ADMIN') conditions.push({ role: 'ADMIN' });
        else if (target === 'STAFF') conditions.push({ role: 'STAFF' });
        else if (target === 'INDIVIDUAL') conditions.push({ role: 'USER', membershipType: 'INDIVIDUAL', emailCampaignEnabled: true });
        else if (target === 'CORPORATE') conditions.push({ role: 'USER', membershipType: 'CORPORATE', emailCampaignEnabled: true });
    }

    if (conditions.length === 0) return [];

    const users = await prisma.user.findMany({
        where: { OR: conditions },
        select: { email: true },
    });

    return users.map(u => u.email).filter(Boolean);
}
